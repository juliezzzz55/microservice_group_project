import { connecter, creerCompte, me } from '../ctrl/authCtrl.js';
import { envoyerErreur } from '../utils/reponseHttp.js';

export async function routerAuth(req, res) {
  if (req.method === 'POST' && req.url === '/api/auth/register') {
    return creerCompte(req, res);
  }

  if (req.method === 'POST' && req.url === '/api/auth/login') {
    return connecter(req, res);
  }

  if (req.method === 'GET' && req.url === '/api/auth/me') {
    return me(req, res);
  }

  return envoyerErreur(res, 404, 'Route auth introuvable.');
}
