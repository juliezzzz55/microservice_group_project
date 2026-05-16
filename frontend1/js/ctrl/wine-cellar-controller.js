import { hotelData } from '../models/model.js';
import { renderWineCellarPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initWineCellarPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderWineCellarPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initWineCellarPage);
