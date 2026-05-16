import { hotelData } from '../models/model.js';
import { renderApp } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initConnexion, initEtatConnexion } from './auth-controller.js';

function initApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderApp(hotelData);
  initInteractions();
  initEtatConnexion();
  initConnexion();
}

document.addEventListener('DOMContentLoaded', initApp);
