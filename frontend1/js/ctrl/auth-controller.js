import {
  connexionClient,
  inscriptionClient,
  lireSession
} from '../models/auth-model.js';

function nomComplet(user) {
  return [user.firstName, user.lastName].filter(Boolean).join(' ');
}

function afficherMessage(form, message, type = 'success') {
  const status = form.querySelector('[data-auth-status]');

  if (!status) {
    return;
  }

  status.textContent = message;
  status.className = `auth-status auth-status-${type}`;
}

function setLoading(form, isLoading) {
  const button = form.querySelector('button[type="submit"]');

  if (button) {
    button.disabled = isLoading;
    button.textContent = isLoading ? 'Patientez...' : button.dataset.defaultLabel;
  }
}

export function initConnexion() {
  const form = document.querySelector('[data-login-form]');

  if (!form) {
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  if (button) {
    button.dataset.defaultLabel = button.textContent;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setLoading(form, true);
    afficherMessage(form, '', 'success');

    try {
      const session = await connexionClient({
        email: form.elements.email.value,
        password: form.elements.password.value
      });

      afficherMessage(form, `Bienvenue ${session.user.firstName}.`, 'success');
      window.location.href = 'account.html';
    } catch (error) {
      afficherMessage(form, error.message, 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

export function initEtatConnexion() {
  const session = lireSession();
  const links = document.querySelectorAll('[data-auth-link]');

  links.forEach((link) => {
    if (!session?.user) {
      link.textContent = link.dataset.defaultText || 'Connexion';
      link.href = 'index.html#login';
      return;
    }

    link.textContent = nomComplet(session.user);
    link.href = 'account.html';
    link.title = 'Acceder a mon espace personnel';
  });
}

export function initInscription() {
  const form = document.querySelector('[data-signup-form]');

  if (!form) {
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  if (button) {
    button.dataset.defaultLabel = button.textContent;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setLoading(form, true);
    afficherMessage(form, '', 'success');

    if (!form.elements.consent.checked) {
      afficherMessage(form, 'Vous devez accepter les conditions.', 'error');
      setLoading(form, false);
      return;
    }

    try {
      const session = await inscriptionClient({
        firstName: form.elements.firstName.value,
        lastName: form.elements.lastName.value,
        email: form.elements.email.value,
        phone: form.elements.phone.value,
        password: form.elements.password.value,
        confirmPassword: form.elements.confirmPassword.value
      });

      afficherMessage(form, `Compte cree. Bienvenue ${session.user.firstName}.`, 'success');
      form.reset();
      window.location.href = 'account.html';
    } catch (error) {
      afficherMessage(form, error.message, 'error');
    } finally {
      setLoading(form, false);
    }
  });
}
