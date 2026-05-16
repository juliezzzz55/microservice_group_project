import { API_ENDPOINT } from "../config/config.js";

let currentUser = null;
const AUTH_TOKEN_KEY = "auth_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export function setUser(user) {
  currentUser = user;
}

export function getUser() {
  return currentUser;
}

export function clearUser() {
  currentUser = null;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    return;
  }

  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setRefreshToken(token) {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
    return;
  }

  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

function buildAuthHeaders() {
  const token = getAuthToken();
  const headers = { "Content-Type": "application/json" };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function login(payload) {
  const res = await fetch(`${API_ENDPOINT}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "include",
  });
  const json = await res.json();

  if (res.ok && json?.token) {
    setAuthToken(json.token);
    setRefreshToken(json.refreshToken);
  }

  return { status: res.ok, data: json };
}

export async function logout() {
  const res = await fetch(`${API_ENDPOINT}/auth/logout`, {
    method: "POST",
    headers: buildAuthHeaders(),
    credentials: "include",
  });
  const json = await res.json();

  clearUser();
  return { status: res.ok, data: json };
}

export async function getCurrentUser() {
  const res = await fetch(`${API_ENDPOINT}/auth/me`, {
    method: "GET",
    headers: buildAuthHeaders(),
    credentials: "include",
  });
  const json = await res.json();
  return { status: res.ok, data: json };
}

export async function refreshSession() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return { status: false, data: { message: 'Session expiree, reconnexion requise.' } };
  }

  const res = await fetch(`${API_ENDPOINT}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
    credentials: 'include',
  });
  const json = await res.json().catch(() => ({}));

  if (res.ok && json?.token) {
    setAuthToken(json.token);
    setRefreshToken(json.refreshToken);
  } else if (!res.ok) {
    clearUser();
  }

  return { status: res.ok, data: json };
}
