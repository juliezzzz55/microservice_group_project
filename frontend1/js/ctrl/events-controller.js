import { hotelData } from '../models/model.js';
import { renderEventsPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initEventsPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderEventsPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initEventsPage);
