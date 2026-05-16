import { hotelData } from '../models/model.js';
import { renderSignupPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion, initInscription } from './auth-controller.js';

function initSignupPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderSignupPage(hotelData);
  initInteractions();
  initEtatConnexion();
  initInscription();
}

document.addEventListener('DOMContentLoaded', initSignupPage);
