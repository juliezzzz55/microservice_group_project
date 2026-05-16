const API_BASE_URL = window.location.origin.startsWith('http')
  ? window.location.origin
  : '';
const SESSION_KEY = 'julemma_session';

function lireJetonSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    return session?.token || null;
  } catch (_error) {
    return null;
  }
}

async function request(path, options = {}) {
  let response;
  const token = lireJetonSession();

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      },
      ...options
    });
  } catch (error) {
    throw new Error('Impossible de joindre le serveur. Verifiez que backend1 est lance.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Une erreur est survenue.');
  }

  return data;
}

export function creerCompte(payload) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function connecter(payload) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function creerReservation(payload) {
  return request('/api/reservations', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function listerReservations(userId) {
  return request(`/api/reservations?userId=${encodeURIComponent(userId)}`);
}
