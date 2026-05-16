import { hotelData } from '../models/model.js';
import { renderRestaurantPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initRestaurantPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderRestaurantPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initRestaurantPage);
