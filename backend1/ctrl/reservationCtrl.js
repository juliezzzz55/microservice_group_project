import { publishReservation } from '../rabbitmq/publierReservation.js';
import { enregistrerReservation, listerReservationsParUtilisateur } from '../db/reservationsDb.js';
import { authentifierRequete } from '../utils/keycloak.js';
import { envoyerErreur, envoyerJson, lireJson } from '../utils/reponseHttp.js';
import logger from '../../ressources/logger.js';

const ROOM_LIMITS = {
  'suite-presidentielle': { adults: 2, children: 1 },
  'chambre-deluxe': { adults: 2, children: 1 },
  'junior-suite': { adults: 2, children: 1 },
  'chambre-familiale': { adults: 2, children: 2 },
  'chambre-standard': { adults: 2, children: 1 }
};

function creerIdReservation() {
  return `reservation-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function dateValide(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || ''));
}

function normaliserNombre(value, fallback = 0) {
  const number = Number(value);
  return Number.isInteger(number) ? number : fallback;
}

function calculerNuits(arrival, departure) {
  const start = new Date(`${arrival}T12:00:00`);
  const end = new Date(`${departure}T12:00:00`);
  return Math.round((end - start) / 86400000);
}

function creerReservation(body, user) {
  const roomSlug = String(body.roomSlug || '').trim();
  const roomName = String(body.roomName || '').trim();
  const arrival = String(body.arrival || '').trim();
  const departure = String(body.departure || '').trim();
  const adults = normaliserNombre(body.adults, 1);
  const children = normaliserNombre(body.children, 0);
  const basePrice = normaliserNombre(body.basePrice, 0);
  const totalPrice = normaliserNombre(body.totalPrice, 0);
  const limits = ROOM_LIMITS[roomSlug];

  if (!user.id || !user.email) {
    return { error: 'Utilisateur manquant pour la reservation.' };
  }

  if (!limits || !roomName) {
    return { error: 'Chambre invalide.' };
  }

  if (!dateValide(arrival) || !dateValide(departure)) {
    return { error: 'Dates invalides.' };
  }

  const nights = calculerNuits(arrival, departure);
  if (nights <= 0) {
    return { error: 'La date de depart doit etre apres la date d arrivee.' };
  }

  if (adults < 1 || adults > limits.adults || children < 0 || children > limits.children) {
    return { error: 'Nombre de voyageurs invalide pour cette chambre.' };
  }

  return {
    reservation: {
      id: creerIdReservation(),
      userId: user.id,
      clientFirstName: user.firstName,
      clientLastName: user.lastName,
      clientEmail: user.email,
      clientPhone: user.phone || '',
      roomSlug,
      roomName,
      arrival,
      departure,
      adults,
      children,
      travelers: `${adults} adulte${adults > 1 ? 's' : ''}, ${children} enfant${children > 1 ? 's' : ''}`,
      nights,
      basePrice,
      totalPrice,
      status: 'En attente',
      createdAt: new Date().toISOString()
    }
  };
}

export async function creerReservationClient(req, res) {
  logger.info({ url: req.url }, 'Création réservation');
  try {
    const user = await authentifierRequete(req);
    const body = await lireJson(req);
    const result = creerReservation(body, user);

    if (result.error) {
      return envoyerErreur(res, 400, result.error);
    }

    const reservation = await enregistrerReservation(result.reservation);

    let rabbitmq = { sent: true };
    try {
      await publishReservation(reservation);
    } catch (error) {
      rabbitmq = { sent: false, error: error.message };
    }

    return envoyerJson(res, 201, {
      message: rabbitmq.sent
        ? 'Reservation enregistree et envoyee a RabbitMQ.'
        : 'Reservation enregistree. RabbitMQ est indisponible.',
      reservation,
      rabbitmq
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Erreur création réservation');
    const statusCode = error.message === 'Authentification requise.' ? 401 : 500;
    return envoyerErreur(res, statusCode, statusCode === 401 ? error.message : `Erreur serveur: ${error.message}`);
  }
}

export async function listerReservationsClient(req, res) {
  logger.info({ url: req.url }, 'Liste des réservations');
  try {
    const user = await authentifierRequete(req);
    const reservations = await listerReservationsParUtilisateur(user.id);

    return envoyerJson(res, 200, { reservations });
  } catch (error) {
    const statusCode = error.message === 'Authentification requise.' ? 401 : 500;
    return envoyerErreur(res, statusCode, statusCode === 401 ? error.message : `Erreur serveur: ${error.message}`);
  }
}
