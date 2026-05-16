import "../../config/env.js";
import { getEnv } from "../../config/env.js";
import logger from "../../ressources/logger.js";
import {
  authentifierRequete,
  chargerProfilUtilisateur,
  connecterUtilisateurKeycloak,
  creerSession,
  creerUtilisateurKeycloak,
  normaliserEmail,
  rafraichirSessionKeycloak,
} from "../utils/keycloak.js";

const KEYCLOAK_URL = getEnv("KEYCLOAK_URL");

export async function health(_req, res) {
  logger.info('Health check demandé');
  try {
    const response = await fetch(`${KEYCLOAK_URL}/health/ready`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const json = await response.json();

    res.status(response.ok ? 200 : 503).json({ status: response.ok, data: json });
  } catch (err) {
    res.status(503).json({ status: false, error: err.message });
  }
}

export async function creerCompte(req, res) {
  logger.info({ url: req.url }, 'Création de compte');
  try {
    const body = req.body || {};
    const firstName = String(body.firstName || "").trim();
    const lastName = String(body.lastName || "").trim();
    const email = normaliserEmail(body.email);
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");
    const confirmPassword = String(body.confirmPassword || "");

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return res.status(400).json({
        message: "Tous les champs obligatoires doivent etre remplis.",
      });
    }

    if (!email.includes("@")) {
      return res.status(400).json({ message: "Email invalide." });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 6 caracteres.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Les mots de passe ne correspondent pas.",
      });
    }

    await creerUtilisateurKeycloak({
      firstName,
      lastName,
      email,
      phone,
      password,
    });

    const tokenData = await connecterUtilisateurKeycloak(email, password);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return res.status(201).json({
      message: "Compte cree avec succes.",
      ...creerSession(tokenData, user),
    });
  } catch (error) {
    logger.error({ err: error.message }, 'Erreur création de compte');
    const statusCode = /existe deja/i.test(error.message) ? 409 : 500;
    return res.status(statusCode).json({
      message:
        statusCode === 409 ? error.message : `Erreur serveur: ${error.message}`,
    });
  }
}

export async function connecter(req, res) {
  logger.info({ url: req.url }, 'Connexion utilisateur');
  try {
    const body = req.body || {};
    const identifier = String(body.username || body.email || body.identifier || "").trim();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Identifiant et mot de passe obligatoires.",
      });
    }

    const tokenData = await connecterUtilisateurKeycloak(identifier, password);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return res.status(200).json({
      message: "Connexion reussie.",
      ...creerSession(tokenData, user),
    });
  } catch (error) {
    const statusCode = /incorrect|invalid|unauthorized|invalid_grant/i.test(error.message)
      ? 401
      : 500;

    return res.status(statusCode).json({
      message:
        statusCode === 401
          ? "Email ou mot de passe incorrect."
          : `Erreur serveur: ${error.message}`,
    });
  }
}

export async function logout(_req, res) {
  return res.status(200).json({ message: "Deconnexion reussie." });
}

export async function rafraichirSession(req, res) {
  try {
    const refreshToken = String(req.body?.refreshToken || "").trim();

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token manquant." });
    }

    const tokenData = await rafraichirSessionKeycloak(refreshToken);
    const user = await chargerProfilUtilisateur(tokenData.access_token);

    return res.status(200).json({
      message: "Session rafraichie.",
      ...creerSession(tokenData, user),
    });
  } catch (error) {
    return res.status(401).json({
      message: "Session expiree, reconnexion requise.",
      error: error.message,
    });
  }
}

export async function me(req, res) {
  try {
    const user = req.auth?.user || (await authentifierRequete(req));
    const role =
      user.roles.find((value) => !["offline_access", "uma_authorization"].includes(value)) ??
      null;

    return res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      role,
      roles: user.roles,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
}

export function admin(_req, res) {
  res.json({ message: "Bienvenue dans la zone admin" });
}

export function requireRole(role) {
  return (req, res, next) => {
    if (!req.auth?.user?.roles?.includes(role)) {
      return res.status(403).json({
        error: "Forbidden",
        requiredRole: role,
      });
    }

    return next();
  };
}

export function requireAuth(req, res, next) {
  if (!req.auth?.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return next();
}

export async function verifyToken(req, res, next) {
  try {
    const user = await authentifierRequete(req);
    req.auth = { user };
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      error: error.message,
    });
  }
}

export default {
  health,
  creerCompte,
  connecter,
  logout,
  rafraichirSession,
  verifyToken,
  me,
  admin,
  requireRole,
  requireAuth,
};
