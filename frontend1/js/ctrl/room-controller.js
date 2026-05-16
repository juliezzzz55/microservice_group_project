import { hotelData } from '../models/model.js';
import { envoyerReservationClient, lireSession } from '../models/auth-model.js';
import { renderRoomDetailPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function lireChambreDepuisUrl() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('id');

  return hotelData.rooms.items.find((room) => room.slug === slug) || hotelData.rooms.items[0];
}

const MONTHS = [
  'Janvier',
  'Fevrier',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Aout',
  'Septembre',
  'Octobre',
  'Novembre',
  'Decembre'
];

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function afficherDate(value) {
  if (!value) return 'Choisir';

  return new Intl.DateTimeFormat('fr-CH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(`${value}T12:00:00`));
}

function calculerPrixNuit(date, basePrice) {
  const day = date.getDay();
  const month = date.getMonth();
  let multiplier = 1;

  if (day === 5 || day === 6) multiplier += 0.14;
  if ([5, 6, 11].includes(month)) multiplier += 0.12;

  return Math.round((basePrice * multiplier) / 10) * 10;
}

function nombreNuits(arrival, departure) {
  if (!arrival || !departure) return 0;
  const start = new Date(`${arrival}T12:00:00`);
  const end = new Date(`${departure}T12:00:00`);

  return Math.max(0, Math.round((end - start) / 86400000));
}

function calculerTotal(arrival, departure, basePrice) {
  const nights = nombreNuits(arrival, departure);
  let total = 0;
  const date = new Date(`${arrival}T12:00:00`);

  for (let i = 0; i < nights; i += 1) {
    total += calculerPrixNuit(date, basePrice);
    date.setDate(date.getDate() + 1);
  }

  return { nights, total };
}

function lirePrixTotal(form) {
  const basePrice = Number(form.dataset.basePrice);
  const { total } = calculerTotal(
    form.elements.arrival.value,
    form.elements.departure.value,
    basePrice
  );

  return total;
}

function initCalendrier(form) {
  const calendar = form.querySelector('[data-booking-calendar]');
  const grid = form.querySelector('[data-calendar-grid]');
  const label = form.querySelector('[data-calendar-label]');
  const arrivalLabel = form.querySelector('[data-arrival-label]');
  const departureLabel = form.querySelector('[data-departure-label]');
  const priceDetail = form.querySelector('[data-price-detail]');
  const priceTotal = form.querySelector('[data-price-total]');
  const basePrice = Number(form.dataset.basePrice);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectionMode = 'arrival';

  function ouvrirCalendrier(mode = 'arrival') {
    selectionMode = mode;
    calendar.hidden = false;
    form.querySelectorAll('[data-date-trigger]').forEach((trigger) => {
      trigger.classList.toggle('is-active', trigger.dataset.dateTrigger === selectionMode);
    });
  }

  function fermerCalendrier() {
    calendar.hidden = true;
    form.querySelectorAll('[data-date-trigger]').forEach((trigger) => {
      trigger.classList.remove('is-active');
    });
  }

  function updatePrice() {
    const arrival = form.elements.arrival.value;
    const departure = form.elements.departure.value;
    arrivalLabel.textContent = afficherDate(arrival);
    departureLabel.textContent = afficherDate(departure);

    const { nights, total } = calculerTotal(arrival, departure, basePrice);
    if (!nights) {
      priceDetail.textContent = 'Selectionnez vos dates.';
      priceTotal.textContent = `${basePrice} CHF`;
      return;
    }

    priceDetail.textContent = `${nights} nuit${nights > 1 ? 's' : ''}, prix ajuste selon les dates.`;
    priceTotal.textContent = `${total.toLocaleString('fr-CH')} CHF`;
  }

  function render() {
    label.textContent = `${MONTHS[visibleMonth.getMonth()]} ${visibleMonth.getFullYear()}`;
    grid.innerHTML = '';

    const firstDay = new Date(visibleMonth);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const gridStart = new Date(firstDay);
    gridStart.setDate(firstDay.getDate() - startOffset);

    const arrival = form.elements.arrival.value;
    const departure = form.elements.departure.value;

    for (let i = 0; i < 42; i += 1) {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + i);
      const value = formatDate(date);
      const button = document.createElement('button');
      const price = calculerPrixNuit(date, basePrice);
      const isPast = date < today;
      const isCurrentMonth = date.getMonth() === visibleMonth.getMonth();
      const inRange = arrival && departure && value > arrival && value < departure;

      button.type = 'button';
      button.className = 'calendar-day';
      button.innerHTML = `<strong>${date.getDate()}</strong><span>${price} CHF</span>`;
      button.disabled = isPast;

      if (!isCurrentMonth) button.classList.add('is-muted');
      if (value === arrival) button.classList.add('is-start');
      if (value === departure) button.classList.add('is-end');
      if (inRange) button.classList.add('is-range');

      button.addEventListener('click', () => {
        const currentArrival = form.elements.arrival.value;
        const currentDeparture = form.elements.departure.value;

        if (selectionMode === 'arrival' || !currentArrival || currentDeparture || value <= currentArrival) {
          form.elements.arrival.value = value;
          form.elements.departure.value = '';
          selectionMode = 'departure';
          ouvrirCalendrier('departure');
        } else {
          form.elements.departure.value = value;
          fermerCalendrier();
        }

        updatePrice();
        render();
      });

      grid.appendChild(button);
    }
  }

  form.querySelector('[data-calendar-prev]').addEventListener('click', () => {
    const previous = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    if (previous >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      visibleMonth = previous;
      render();
    }
  });

  form.querySelector('[data-calendar-next]').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    render();
  });

  form.querySelectorAll('[data-date-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      ouvrirCalendrier(trigger.dataset.dateTrigger);
      render();
    });
  });

  document.addEventListener('click', (event) => {
    if (!form.contains(event.target)) {
      fermerCalendrier();
    }
  });

  updatePrice();
  render();
  fermerCalendrier();
}

function initVoyageurs(form) {
  const limits = {
    adults: Number(form.dataset.maxAdults),
    children: Number(form.dataset.maxChildren)
  };
  const minimums = { adults: 1, children: 0 };

  function update(type, value) {
    const nextValue = Math.max(minimums[type], Math.min(limits[type], value));
    form.elements[type].value = String(nextValue);
    form.querySelector(`[data-guest-count="${type}"]`).textContent = nextValue;

    const minus = form.querySelector(`[data-guest-minus="${type}"]`);
    const plus = form.querySelector(`[data-guest-plus="${type}"]`);
    minus.disabled = nextValue <= minimums[type];
    plus.disabled = nextValue >= limits[type];
  }

  ['adults', 'children'].forEach((type) => {
    form.querySelector(`[data-guest-minus="${type}"]`).addEventListener('click', () => {
      update(type, Number(form.elements[type].value) - 1);
    });

    form.querySelector(`[data-guest-plus="${type}"]`).addEventListener('click', () => {
      update(type, Number(form.elements[type].value) + 1);
    });

    update(type, Number(form.elements[type].value));
  });
}

function initReservationChambre(room) {
  const form = document.querySelector('[data-room-booking-form]');
  if (!form) return;

  initCalendrier(form);
  initVoyageurs(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const status = form.querySelector('[data-booking-status]');
    const session = lireSession();

    if (!session?.user) {
      window.location.href = 'index.html#login';
      return;
    }

    if (!form.elements.arrival.value || !form.elements.departure.value) {
      if (status) {
        status.textContent = 'Choisissez une date d arrivee et une date de depart.';
        status.className = 'auth-status auth-status-error';
      }
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) {
      button.disabled = true;
      button.textContent = 'Envoi...';
    }

    try {
      const response = await envoyerReservationClient({
        roomSlug: room.slug,
        roomName: room.name,
        arrival: form.elements.arrival.value,
        departure: form.elements.departure.value,
        adults: Number(form.elements.adults.value),
        children: Number(form.elements.children.value),
        basePrice: Number(form.dataset.basePrice),
        totalPrice: lirePrixTotal(form)
      });

      if (status) {
        status.textContent = response.rabbitmq?.sent
          ? 'Demande enregistree et envoyee a la reception.'
          : 'Demande enregistree. RabbitMQ est indisponible pour le moment.';
        status.className = response.rabbitmq?.sent
          ? 'auth-status auth-status-success'
          : 'auth-status auth-status-error';
      }

      window.setTimeout(() => {
        window.location.href = 'account.html';
      }, 900);
    } catch (error) {
      if (status) {
        status.textContent = error.message;
        status.className = 'auth-status auth-status-error';
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = 'Demander la reservation';
      }
    }
  });
}

function initRoomPage() {
  const app = document.getElementById('app');
  if (!app) return;

  const room = lireChambreDepuisUrl();
  document.title = `Julemma Hotel | ${room.name}`;

  app.innerHTML = renderRoomDetailPage(hotelData, room);
  initInteractions();
  initEtatConnexion();
  initReservationChambre(room);
}

document.addEventListener('DOMContentLoaded', initRoomPage);
