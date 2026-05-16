import { reservations, getFilteredReservations } from '../models/reservationModel.js?v=20260428';

function getStatusClass(status) {
    if (status === 'validee') return 'pill-validee';
    if (status === 'refusee') return 'pill-refusee';
    return 'pill-attente';
}

function formatDate(value) {
    if (!value) return '-';

    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString('fr-CH');
}

export function renderReservations(filter = 'all') {
    const list = document.getElementById('reservation-list');
    const filteredReservations = getFilteredReservations(filter);

    if (!list) {
        return;
    }

    if (!filteredReservations.length) {
        list.innerHTML = '<div class="empty-state"><p>Aucune reservation a afficher.</p></div>';
        return;
    }

    list.innerHTML = filteredReservations.map((r) => `
        <div class="res-card">
            <div class="res-card-top">
                <div class="res-card-ident">
                    <div>
                        <div class="res-card-name">${r.client_name}</div>
                        <div class="res-card-meta">${r.client_email || 'Aucun email'} - ${r.room_number}</div>
                    </div>
                </div>
                <span class="status-pill ${getStatusClass(r.status)}">${r.status_label || 'En attente'}</span>
            </div>
            <div class="res-card-info">
                <div class="info-block">
                    <div class="info-label">Arrivee</div>
                    <div class="info-val">${formatDate(r.checkin)}</div>
                </div>
                <div class="info-block">
                    <div class="info-label">Depart</div>
                    <div class="info-val">${formatDate(r.checkout)}</div>
                </div>
                <div class="info-block">
                    <div class="info-label">Voyageurs</div>
                    <div class="info-val">${r.guests || 1}</div>
                </div>
                <div class="info-block">
                    <div class="info-label">Chambre</div>
                    <div class="info-val">${r.room_type || r.room_number}</div>
                </div>
            </div>
            <div class="res-card-actions">
                ${r.status === 'en_attente'
                    ? `
                        <button class="btn btn-primary btn-sm" onclick="approveReservation(${r.id})">Approuver</button>
                        <button class="btn btn-ghost btn-sm" onclick="openRefuseModal(${r.id})">Refuser</button>
                    `
                    : `<div class="res-card-note">Reservation ${String(r.status_label || '').toLowerCase()}.</div>`
                }
            </div>
        </div>
    `).join('');
}

export function updateKpis() {
    const totalEl = document.getElementById('stat-total');
    const pendingEl = document.getElementById('stat-attente');
    const validatedEl = document.getElementById('stat-validee');
    const refusedEl = document.getElementById('stat-refusee');
    const pendingBadgeEl = document.getElementById('badge-demandes');

    if (totalEl) {
        totalEl.textContent = reservations.length;
    }

    const pendingCount = reservations.filter((reservation) => reservation.status === 'en_attente').length;
    const validatedCount = reservations.filter((reservation) => reservation.status === 'validee').length;
    const refusedCount = reservations.filter((reservation) => reservation.status === 'refusee').length;

    if (pendingEl) {
        pendingEl.textContent = pendingCount;
    }

    if (validatedEl) {
        validatedEl.textContent = validatedCount;
    }

    if (refusedEl) {
        refusedEl.textContent = refusedCount;
    }

    if (pendingBadgeEl) {
        pendingBadgeEl.textContent = pendingCount;
    }
}
