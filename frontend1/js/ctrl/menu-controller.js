import { hotelData } from '../models/model.js';
import { renderMenuPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initMenuPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderMenuPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initMenuPage);
