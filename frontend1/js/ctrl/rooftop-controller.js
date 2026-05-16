import { hotelData } from '../models/model.js';
import { renderRooftopPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initRooftopPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderRooftopPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initRooftopPage);
