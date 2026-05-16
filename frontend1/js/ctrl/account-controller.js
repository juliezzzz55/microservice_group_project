import { hotelData } from '../models/model.js';
import {
  lireReservationsClient,
  lireReservationsClientServeur,
  lireSession,
  supprimerSession
} from '../models/auth-model.js';
import { renderAccountPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

async function initAccountPage() {
  const app = document.getElementById('app');
  if (!app) return;

  const session = lireSession();

  if (!session?.user) {
    window.location.href = 'index.html#login';
    return;
  }

  let reservations;
  try {
    reservations = await lireReservationsClientServeur(session.user.id);
  } catch (error) {
    reservations = lireReservationsClient(session.user.id);
  }

  app.innerHTML = renderAccountPage(hotelData, session, reservations);
  initInteractions();
  initEtatConnexion();

  const logoutButton = document.querySelector('[data-logout]');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      supprimerSession();
      window.location.href = 'index.html#login';
    });
  }
}

document.addEventListener('DOMContentLoaded', initAccountPage);
