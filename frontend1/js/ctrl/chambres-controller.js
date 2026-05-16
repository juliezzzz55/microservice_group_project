import { hotelData } from '../models/model.js';
import { renderRoomsPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initRoomsPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderRoomsPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initRoomsPage);
