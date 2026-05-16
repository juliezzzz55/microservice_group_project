import { hotelData } from '../models/model.js';
import { renderSpaPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initSpaPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderSpaPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initSpaPage);
