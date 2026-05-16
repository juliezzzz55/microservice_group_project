import { hotelData } from '../models/model.js';
import { renderAboutPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initAboutPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderAboutPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initAboutPage);
