import "../../config/env.js";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { getEnv, getListEnv } from "../../config/env.js";

const KEYCLOAK_URL = getEnv("KEYCLOAK_URL");
const KEYCLOAK_ISSUER_URL = getEnv("KEYCLOAK_ISSUER_URL", KEYCLOAK_URL);
const KEYCLOAK_REALM = getEnv("KEYCLOAK_REALM", "hotelrealm");
const KEYCLOAK_CLIENT_ID = getEnv("KEYCLOAK_CLIENT_ID", "my-client");
const KEYCLOAK_ADMIN_REALM = getEnv("KEYCLOAK_ADMIN_REALM", "master");
const KEYCLOAK_ADMIN_CLIENT_ID = getEnv("KEYCLOAK_ADMIN_CLIENT_ID", "admin-cli");
const KEYCLOAK_ADMIN_USERNAME = getEnv(
  "KEYCLOAK_ADMIN_USERNAME",
  process.env.KEYCLOAK_ADMIN,
);
const KEYCLOAK_ADMIN_PASSWORD = getEnv("KEYCLOAK_ADMIN_PASSWORD");

const JWKS = createRemoteJWKSet(
  new URL(`${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/certs`)
);

export function normaliserEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function toFormBody(payload) {
  const params = new URLSearchParams();

  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });

  return params;
}

async function lireJsonOuErreur(response, fallbackMessage) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error_description || data.error || data.message || fallbackMessage);
  }

  return data;
}

async function obtenirJetonAdmin() {
  const response = await fetch(
    `${KEYCLOAK_URL}/realms/${KEYCLOAK_ADMIN_REALM}/protocol/openid-connect/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: toFormBody({
        client_id: KEYCLOAK_ADMIN_CLIENT_ID,
        grant_type: "password",
        username: KEYCLOAK_ADMIN_USERNAME,
        password: KEYCLOAK_ADMIN_PASSWORD,
      }),
    }
  );

  const data = await lireJsonOuErreur(
    response,
    "Impossible de se connecter a Keycloak en admin."
  );

  return data.access_token;
}

export async function creerUtilisateurKeycloak({
  firstName,
  lastName,
  email,
  phone,
  password,
}) {
  const adminToken = await obtenirJetonAdmin();
  const response = await fetch(`${KEYCLOAK_URL}/admin/realms/${KEYCLOAK_REALM}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${adminToken}`,
    },
    body: JSON.stringify({
      username: email,
      email,
      firstName,
      lastName,
      enabled: true,
      emailVerified: true,
      attributes: {
        phone: [phone || ""],
      },
      credentials: [
        {
          type: "password",
          value: password,
          temporary: false,
        },
      ],
    }),
  });

  if (response.status === 409) {
    throw new Error("Un compte existe deja avec cet email.");
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.errorMessage || data.message || "Impossible de creer le compte Keycloak.");
  }
}

export async function connecterUtilisateurKeycloak(email, password) {
  const response = await fetch(
    `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: toFormBody({
        client_id: KEYCLOAK_CLIENT_ID,
        grant_type: "password",
        scope: "openid profile email",
        username: email,
        password,
      }),
    }
  );

  return lireJsonOuErreur(response, "Email ou mot de passe incorrect.");
}

export async function rafraichirSessionKeycloak(refreshToken) {
  const response = await fetch(
    `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: toFormBody({
        client_id: KEYCLOAK_CLIENT_ID,
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    }
  );

  return lireJsonOuErreur(response, "Session expiree, reconnexion requise.");
}

export async function chargerProfilUtilisateur(accessToken) {
  const response = await fetch(
    `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/userinfo`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = await lireJsonOuErreur(
    response,
    "Impossible de recuperer le profil utilisateur."
  );

  return {
    id: data.sub,
    firstName: data.given_name || "",
    lastName: data.family_name || "",
    email: data.email || "",
    phone: Array.isArray(data.phone) ? data.phone[0] : data.phone || "",
    username: data.preferred_username || data.email || "",
  };
}

export function creerSession(tokenData, user) {
  return {
    token: tokenData.access_token,
    refreshToken: tokenData.refresh_token,
    expiresIn: tokenData.expires_in,
    user,
  };
}

function extraireBearerToken(req) {
  const authHeader = req.headers.authorization || "";

  if (!authHeader.startsWith("Bearer ")) {
    return null;
  }

  return authHeader.slice(7).trim();
}

function verifierIssuer(issuer) {
  const realmSuffix = `/realms/${KEYCLOAK_REALM}`;
  const allowedIssuers = new Set(
    [KEYCLOAK_ISSUER_URL, KEYCLOAK_URL, ...getListEnv("KEYCLOAK_ISSUER_ALIASES")]
      .map((baseUrl) => baseUrl.replace(/\/$/, ""))
      .map((baseUrl) => `${baseUrl}${realmSuffix}`),
  );

  if (allowedIssuers.has(issuer)) {
    return;
  }

  if (typeof issuer === "string" && issuer.endsWith(realmSuffix)) {
    return;
  }

  throw new Error(`Issuer invalide: ${issuer || "absent"}`);
}

export async function authentifierRequete(req) {
  const token = extraireBearerToken(req);

  if (!token) {
    throw new Error("Authentification requise.");
  }

  const { payload } = await jwtVerify(token, JWKS);
  verifierIssuer(payload.iss);

  return {
    id: payload.sub,
    firstName: payload.given_name || "",
    lastName: payload.family_name || "",
    email: payload.email || "",
    phone: Array.isArray(payload.phone) ? payload.phone[0] : payload.phone || "",
    username: payload.preferred_username || payload.email || "",
    roles: payload.realm_access?.roles || [],
  };
}
