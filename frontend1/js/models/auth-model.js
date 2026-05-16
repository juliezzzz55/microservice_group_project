import { connecter, creerCompte, creerReservation, listerReservations } from '../api.js';

const SESSION_KEY = 'julemma_session';
const RESERVATIONS_KEY = 'julemma_reservations';

export async function inscriptionClient(formData) {
  const session = await creerCompte(formData);
  enregistrerSession(session);
  return session;
}

export async function connexionClient(formData) {
  const session = await connecter(formData);
  enregistrerSession(session);
  return session;
}

export function enregistrerSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function lireSession() {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export function supprimerSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function lireReservationsClient(userId) {
  const reservations = JSON.parse(localStorage.getItem(RESERVATIONS_KEY) || '[]');
  return reservations.filter((reservation) => reservation.userId === userId);
}

function creerIdReservation() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `reservation-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ajouterReservationClient(userId, reservation) {
  const reservations = JSON.parse(localStorage.getItem(RESERVATIONS_KEY) || '[]');
  const nouvelleReservation = {
    id: creerIdReservation(),
    userId,
    status: 'En attente',
    createdAt: new Date().toISOString(),
    ...reservation
  };

  reservations.push(nouvelleReservation);
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));

  return nouvelleReservation;
}

export function enregistrerReservationLocale(reservation) {
  const reservations = JSON.parse(localStorage.getItem(RESERVATIONS_KEY) || '[]');
  const existe = reservations.some((item) => item.id === reservation.id);

  if (!existe) {
    reservations.push(reservation);
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
  }

  return reservation;
}

export async function envoyerReservationClient(reservation) {
  const session = lireSession();

  if (!session?.user) {
    throw new Error('Vous devez etre connecte pour reserver.');
  }

  const response = await creerReservation(reservation);
  enregistrerReservationLocale(response.reservation);

  return response;
}

export async function lireReservationsClientServeur(userId) {
  const response = await listerReservations(userId);
  response.reservations.forEach(enregistrerReservationLocale);

  return response.reservations;
}
