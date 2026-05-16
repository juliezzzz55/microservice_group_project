import { reservations } from '../models/reservationModel.js?v=20260428';

function startOfCalendarGrid(date) {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const dayIndex = (firstDayOfMonth.getDay() + 6) % 7;
    const start = new Date(firstDayOfMonth);
    start.setDate(firstDayOfMonth.getDate() - dayIndex);
    return start;
}

function isSameDay(a, b) {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function parseDate(value) {
    if (!value) return null;

    const rawValue = String(value);
    const date = rawValue.includes('T')
        ? new Date(rawValue)
        : new Date(`${rawValue}T12:00:00`);

    date.setHours(12, 0, 0, 0);
    return Number.isNaN(date.getTime()) ? null : date;
}

function getReservationsForDay(day) {
    return reservations.map((reservation) => {
        const status = String(reservation.status || '').toLowerCase();
        if (status !== 'validee') {
            return null;
        }

        const arrival = parseDate(reservation.arrival || reservation.checkin);
        const departure = parseDate(reservation.departure || reservation.checkout);

        if (!arrival || !departure) {
            return null;
        }

        const current = new Date(day);
        current.setHours(12, 0, 0, 0);

        if (current < arrival || current > departure) {
            return null;
        }

        return {
            reservation,
            isArrival: isSameDay(current, arrival),
            isDeparture: isSameDay(current, departure),
        };
    }).filter(Boolean);
}

function getClientLabel(reservation) {
    const fullName =
        reservation.client_name ||
        [reservation.clientFirstName, reservation.clientLastName].filter(Boolean).join(' ').trim() ||
        reservation.client_email ||
        'Client';

    return String(fullName).split(' ')[0];
}

function getRoomLabel(reservation) {
    return (
        reservation.roomName ||
        reservation.room_name ||
        reservation.room_number ||
        reservation.room_type ||
        reservation.roomSlug ||
        reservation.room_slug ||
        'Chambre'
    );
}

function getEventClass(dayReservation) {
    if (dayReservation.isArrival) return 'ev-checkin';
    if (dayReservation.isDeparture) return 'ev-checkout';
    return 'ev-stay';
}

export function renderCalendar(date = new Date()) {
    const title = document.getElementById('cal-title');
    const grid = document.getElementById('calendar-days');

    if (title) {
        title.textContent = date.toLocaleDateString('fr-CH', {
            month: 'long',
            year: 'numeric',
        });
    }

    if (!grid) {
        return;
    }

    const today = new Date();
    const gridStart = startOfCalendarGrid(date);
    const month = date.getMonth();
    const cells = [];

    for (let index = 0; index < 42; index += 1) {
        const current = new Date(gridStart);
        current.setDate(gridStart.getDate() + index);

        const isOtherMonth = current.getMonth() !== month;
        const dayReservations = getReservationsForDay(current);

        cells.push(`
            <div class="cal-day${isOtherMonth ? ' other-month' : ''}${isSameDay(current, today) ? ' today' : ''}">
                <span class="day-num">${current.getDate()}</span>
                ${dayReservations
                    .slice(0, 3)
                    .map((dayReservation) => {
                        const { reservation } = dayReservation;
                        const label = `${getClientLabel(reservation)} - ${getRoomLabel(reservation)}`;
                        return `
                            <div class="cal-event ${getEventClass(dayReservation)}" title="${label}">
                                ${label}
                            </div>
                        `;
                    })
                    .join('')}
                ${dayReservations.length > 3 ? `<div class="cal-event cal-event-more">+${dayReservations.length - 3}</div>` : ''}
            </div>
        `);
    }

    grid.innerHTML = cells.join('');
}
