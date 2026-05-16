import { hotelData } from '../models/model.js';
import { renderConciergePage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initConciergePage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderConciergePage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initConciergePage);
