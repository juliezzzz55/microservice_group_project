import { creerReservationClient, listerReservationsClient } from '../ctrl/reservationCtrl.js';
import { envoyerErreur } from '../utils/reponseHttp.js';

export async function routerReservations(req, res) {
  if (req.method === 'POST' && req.url === '/api/reservations') {
    return creerReservationClient(req, res);
  }

  if (req.method === 'GET' && req.url.startsWith('/api/reservations')) {
    return listerReservationsClient(req, res);
  }

  return envoyerErreur(res, 404, 'Route reservations introuvable.');
}
