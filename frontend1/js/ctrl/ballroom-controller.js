import { hotelData } from '../models/model.js';
import { renderBallroomPage } from '../views/view.js';
import { initInteractions } from '../views/interactions.js';
import { initEtatConnexion } from './auth-controller.js';

function initBallroomPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderBallroomPage(hotelData);
  initInteractions();
  initEtatConnexion();
}

document.addEventListener('DOMContentLoaded', initBallroomPage);
