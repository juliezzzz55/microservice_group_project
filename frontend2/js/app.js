import { login } from './controllers/authController.js?v=20260428';
import {
    approveReservation as approveReservationRequest,
    loadReservations as loadReservationsRequest,
    refuseReservation as refuseReservationRequest,
} from './controllers/reservationController.js?v=20260428';
import { changeMonth as changeMonthRequest } from './controllers/calendarController.js?v=20260428';
import { showApp } from './controllers/uiController.js?v=20260428';
import {
    clearUser,
    getAuthToken,
    getCurrentUser,
    setUser,
    logout as logoutRequest,
} from './models/userModel.js?v=20260428';
import {
    setReservationFilter,
} from './models/reservationModel.js?v=20260428';
import { renderReservations, updateKpis } from './views/reservationView.js?v=20260428';
import { showToast } from './views/uiView.js?v=20260428';

function formatDisplayName(user, fallback = 'Receptionniste') {
    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim();
    return fullName || user?.displayName || user?.username || fallback;
}

function activateTab(sectionName, button) {
    const tabs = document.querySelectorAll('.nav-tab[data-section]');
    const sections = document.querySelectorAll('.section');
    const targetSectionId = `section-${sectionName}`;
    const targetButton =
        button?.matches?.('.nav-tab[data-section]')
            ? button
            : document.querySelector(`.nav-tab[data-section="${sectionName}"]`);

    tabs.forEach((tab) => {
        tab.classList.toggle('active', tab === targetButton);
    });

    sections.forEach((section) => {
        section.classList.toggle('active', section.id === targetSectionId);
    });
}

let currentReservationFilter = 'all';
let modalAction = null;
let modalReservationId = null;

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const btn = document.getElementById('login-btn');
    const btnText = document.getElementById('login-btn-text');
    const errorEl = document.getElementById('login-error');

    btn.disabled = true;
    btnText.innerHTML = '<span class="spinner"></span>';
    errorEl.style.display = 'none';

    try {
        await login(username, password);
        showApp();
        activateTab('demandes');
    } catch (error) {
        errorEl.textContent = error.message || 'Erreur de connexion';
        errorEl.style.display = 'block';
    } finally {
        btn.disabled = false;
        btnText.textContent = 'Acceder';
    }
});

window.logout = async function() {
    await logoutRequest().catch(() => null);
    clearUser();
    document.getElementById('page-app').style.display = 'none';
    document.getElementById('page-login').style.display = 'flex';
};

window.switchTab = function(button, sectionName) {
    activateTab(sectionName, button);
};

window.loadReservations = async function() {
    await loadReservationsRequest();
    renderReservations(currentReservationFilter);
    updateKpis();
};

window.changeMonth = function(delta) {
    changeMonthRequest(delta);
};

window.filterReservations = function(button, filter) {
    const activeButton =
        button?.matches?.('.filter') ? button : document.querySelector(`.filter[data-filter="${filter}"]`);

    document.querySelectorAll('.filter').forEach((item) => {
        item.classList.toggle('active', item === activeButton);
    });

    currentReservationFilter = filter || 'all';
    setReservationFilter(currentReservationFilter);
    renderReservations(currentReservationFilter);
    updateKpis();
};

window.closeModal = function() {
    const overlay = document.getElementById('modal-overlay');
    const reasonField = document.getElementById('modal-reason');
    if (overlay) {
        overlay.classList.remove('open');
    }
    if (reasonField) {
        reasonField.value = '';
        reasonField.style.display = 'block';
    }
    modalAction = null;
    modalReservationId = null;
};

window.handleOverlayClick = function(event) {
    if (event.target === event.currentTarget) {
        window.closeModal();
    }
};

window.confirmModal = async function() {
    if (!modalAction || !modalReservationId) {
        window.closeModal();
        return;
    }

    const reasonField = document.getElementById('modal-reason');

    try {
        if (modalAction === 'refuse') {
            await refuseReservationRequest(modalReservationId, reasonField?.value?.trim() || '');
        }
        window.closeModal();
    } catch (error) {
        showToast(error.message || 'Action impossible.', 'error');
    }
};

window.approveReservation = async function(id) {
    try {
        await approveReservationRequest(id);
    } catch (error) {
        showToast(error.message || 'Impossible d approuver la reservation.', 'error');
    }
};

window.openRefuseModal = function(id) {
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const confirmButton = document.getElementById('modal-confirm-btn');
    const reasonField = document.getElementById('modal-reason');

    modalAction = 'refuse';
    modalReservationId = id;

    if (title) {
        title.textContent = 'Refuser la reservation';
    }

    if (body) {
        body.textContent = 'Ajoutez un message optionnel qui sera envoye au client.';
    }

    if (confirmButton) {
        confirmButton.textContent = 'Confirmer le refus';
    }

    if (reasonField) {
        reasonField.value = '';
        reasonField.style.display = 'block';
    }

    if (overlay) {
        overlay.classList.add('open');
    }
};

document.querySelectorAll('.nav-tab[data-section]').forEach((button) => {
    button.addEventListener('click', () => {
        activateTab(button.dataset.section, button);
    });
});

async function bootstrapSession() {
    if (!getAuthToken()) {
        return;
    }

    const result = await getCurrentUser();

    if (!result.status) {
        clearUser();
        return;
    }

    const data = result.data?.user || result.data;
    if (!data) {
        clearUser();
        return;
    }

    setUser({
        ...data,
        displayName: formatDisplayName(data, data.username),
    });

    showApp();
    activateTab('demandes');
    renderReservations(currentReservationFilter);
    updateKpis();
}

bootstrapSession().catch(() => {
    clearUser();
});
