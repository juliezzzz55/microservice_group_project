import { envoyerErreur, envoyerJson, lireJson } from '../utils/reponseHttp.js';
import logger from '../../ressources/logger.js';
import {
  authentifierRequete,
  chargerProfilUtilisateur,
  connecterUtilisateurKeycloak,
  creerSession,
  creerUtilisateurKeycloak,
  normaliserEmail
} from '../utils/keycloak.js';

export async function creerCompte(req, res) {
  logger.info({ url: req.url }, 'Création de compte');
  try {
    const body = await lireJson(req);
    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const email = normaliserEmail(body.email);
    const phone = String(body.phone || '').trim();
    const password = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return envoyerErreur(res, 400, 'Tous les champs obligatoires doivent etre remplis.');
    }

    if (!email.includes('@')) {
      return envoyerErreur(res, 400, 'Email invalide.');
    }

    if (password.length < 6) {
      return envoyerErreur(res, 400, 'Le mot de passe doit contenir au moins 6 caracteres.');
    }

    if (password !== confirmPassword) {
      return envoyerErreur(res, 400, 'Les mots de passe ne correspondent pas.');
    }

    await creerUtilisateurKeycloak({
      firstName,
      lastName,
      email,
      phone,
      password
    });
    const tokenData = await connecterUtilisateurKeycloak(email, password);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return envoyerJson(res, 201, {
      message: 'Compte cree avec succes.',
      ...creerSession(tokenData, user)
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Erreur création de compte');
    const statusCode = /existe deja/i.test(error.message) ? 409 : 500;
    return envoyerErreur(res, statusCode, statusCode === 409 ? error.message : `Erreur serveur: ${error.message}`);
  }
}

export async function connecter(req, res) {
  logger.info({ url: req.url }, 'Connexion utilisateur');
  try {
    const body = await lireJson(req);
    const email = normaliserEmail(body.email);
    const password = String(body.password || '');

    if (!email || !password) {
      return envoyerErreur(res, 400, 'Email et mot de passe obligatoires.');
    }

    const tokenData = await connecterUtilisateurKeycloak(email, password);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return envoyerJson(res, 200, {
      message: 'Connexion reussie.',
      ...creerSession(tokenData, user)
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Erreur connexion');
    const statusCode = /incorrect|invalid|unauthorized|invalid_grant/i.test(error.message) ? 401 : 500;
    return envoyerErreur(res, statusCode, statusCode === 401 ? 'Email ou mot de passe incorrect.' : `Erreur serveur: ${error.message}`);
  }
}

export async function me(req, res) {
  logger.info({ url: req.url }, 'Récupération profil utilisateur');
  try {
    const user = await authentifierRequete(req);
    return envoyerJson(res, 200, { user });
  } catch (error) {
    return envoyerErreur(res, 401, error.message);
  }
}
