import { loadReservations } from './reservationController.js?v=20260428';
import { renderCalendar } from '../views/calendarView.js?v=20260428';
import { getUser } from '../models/userModel.js?v=20260428';
import { showToast } from '../views/uiView.js?v=20260428';

export function showApp() {
    document.getElementById('page-login').style.display = 'none';
    document.getElementById('page-app').style.display = 'flex';

    const user = getUser();
    document.getElementById('user-display-name').textContent =
        user?.displayName || user?.username || 'Utilisateur';

    loadReservations().catch((error) => {
        showToast(error.message || 'Impossible de charger les reservations.', 'error');
    });
    renderCalendar();
}
