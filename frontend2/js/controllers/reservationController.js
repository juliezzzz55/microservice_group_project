import { API_ENDPOINT } from '../config/config.js?v=20260428';
import { getAuthToken, refreshSession } from '../models/userModel.js?v=20260428';
import { setReservations, updateReservationStatus } from '../models/reservationModel.js?v=20260428';
import { renderReservations, updateKpis } from '../views/reservationView.js?v=20260428';
import { renderCalendar } from '../views/calendarView.js?v=20260428';
import { showToast } from '../views/uiView.js?v=20260428';

function buildAuthHeaders() {
    const token = getAuthToken();

    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

async function apiFetch(path, options = {}, retry = true) {
    const response = await fetch(`${API_ENDPOINT}${path}`, {
        credentials: 'include',
        ...options,
        headers: {
            ...buildAuthHeaders(),
            ...(options.headers || {}),
        },
    });

    const data = await response.json().catch(() => ({}));

    if (response.status === 401 && retry) {
        const refreshed = await refreshSession();

        if (refreshed.status) {
            return apiFetch(path, options, false);
        }
    }

    if (!response.ok) {
        throw new Error(data?.message || 'Erreur API');
    }

    return data;
}

async function synchroniserReservationsDepuisRabbitMq() {
    const pendingResponse = await apiFetch('/reservations/pending/count', { method: 'GET' });
    const pendingCount = Number(pendingResponse?.nombreReservationsEnAttente || 0);

    for (let index = 0; index < pendingCount; index += 1) {
        await apiFetch('/reservations/consume', { method: 'POST' });
    }
}

export async function loadReservations() {
    try {
        await synchroniserReservationsDepuisRabbitMq();
        const data = await apiFetch('/reservations', { method: 'GET' });
        setReservations(data?.reservations || []);
        renderReservations();
        renderCalendar();
        updateKpis();
    } catch (error) {
        setReservations([]);
        renderReservations();
        renderCalendar();
        updateKpis();
        throw error;
    }
}

export function changeStatus(id, type) {
    updateReservationStatus(id, type === 'valider' ? 'validee' : 'refusee');
    renderReservations();
    renderCalendar();
    updateKpis();
}

export async function approveReservation(id) {
    await apiFetch(`/reservations/${id}/valider`, { method: 'PUT' });
    updateReservationStatus(id, 'validee');
    renderReservations();
    renderCalendar();
    updateKpis();
    showToast('Reservation approuvee.', 'success');
}

export async function refuseReservation(id, message = '') {
    await apiFetch(`/reservations/${id}/refuser`, {
        method: 'PUT',
        body: JSON.stringify({ message }),
    });
    updateReservationStatus(id, 'refusee');
    renderReservations();
    renderCalendar();
    updateKpis();
    showToast('Reservation refusee.', 'info');
}
