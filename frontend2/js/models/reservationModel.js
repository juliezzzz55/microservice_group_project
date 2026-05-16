export let reservations = [];
let currentFilter = 'all';

function normalizeStatus(status) {
    const value = String(status || '').trim().toLowerCase();

    if (value.includes('valid')) return 'validee';
    if (value.includes('refus')) return 'refusee';
    return 'en_attente';
}

export function normalizeReservation(reservation) {
    const clientName =
        reservation.clientName ||
        reservation.client_name ||
        [reservation.clientFirstName, reservation.clientLastName].filter(Boolean).join(' ').trim() ||
        reservation.client_email ||
        'Client';

    return {
        ...reservation,
        client_name: clientName,
        client_email: reservation.client_email || reservation.clientEmail || '',
        room_number:
            reservation.room_number ||
            reservation.roomName ||
            reservation.room_name ||
            reservation.roomSlug ||
            reservation.room_slug ||
            'Chambre',
        room_type: reservation.room_type || reservation.roomType || reservation.room_slug || '',
        checkin: reservation.checkin || reservation.arrival || reservation.arrival_date || '',
        checkout: reservation.checkout || reservation.departure || reservation.departure_date || '',
        guests:
            reservation.guests ||
            Number(reservation.adults || 0) + Number(reservation.children || 0) ||
            1,
        status: normalizeStatus(reservation.status),
        status_label: reservation.status || 'En attente',
    };
}

export function setReservations(data) {
    reservations = Array.isArray(data) ? data.map(normalizeReservation) : [];
}

export function setReservationFilter(filter) {
    currentFilter = filter || 'all';
}

export function getReservationFilter() {
    return currentFilter;
}

export function updateReservationStatus(id, status) {
    const r = reservations.find(r => r.id === id);
    if (r) {
        r.status = normalizeStatus(status);
        r.status_label = r.status === 'validee' ? 'Validee' : r.status === 'refusee' ? 'Refusee' : 'En attente';
    }
}

export function getFilteredReservations(filter) {
    return filter === 'all'
        ? reservations
        : reservations.filter(r => normalizeStatus(r.status) === filter);
}

export function getReservationById(id) {
    return reservations.find(r => r.id === id);
}

export default {
    normalizeReservation,
    setReservations,
    setReservationFilter,
    getReservationFilter,
    updateReservationStatus,
    getFilteredReservations,
    getReservationById,
};  
