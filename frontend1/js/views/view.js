const renderNav = (links) => links.map((link) => {
  if (link.children) {
    return `
      <li class="nav-item-dropdown">
        <button type="button" class="nav-dropdown-toggle">${link.label}</button>
        <ul class="nav-submenu">
          ${link.children.map((child) => `<li><a href="${child.href}">${child.label}</a></li>`).join('')}
        </ul>
      </li>
    `;
  }

  return `<li><a href="${link.href}">${link.label}</a></li>`;
}).join('');

const renderLogo = (brand, href = 'index.html') => `
  <a href="${href}" class="nav-logo" aria-label="${brand}">
    <img src="images/logo.png" alt="${brand}">
  </a>
`;

const renderMarquee = (items) => {
  const duplicated = [...items, ...items];
  return duplicated.map((item) => `<span>${item}</span><span class="dot">◆</span>`).join('');
};

const renderVisualMedia = (item, baseClass) => {
  if (item.image) {
    return `<img src="${item.image}" alt="${item.title || item.label}" class="${baseClass}-image">`;
  }

  return `<div class="${baseClass} ${item.className || ''}"></div>`;
};

const renderStats = (stats) => stats.map((stat) => `
  <div>
    <div class="stat-num">${stat.value}</div>
    <div class="stat-label">${stat.label}</div>
  </div>
`).join('');

const renderRooms = (rooms) => rooms.map((room) => `
  <a href="room.html?id=${room.slug}" class="room-card${room.featured ? ' room-card-featured' : ''}">
    <div class="room-bg">
      <div class="${room.className}" style="width:100%;height:100%">
      </div>
    </div>
    <div class="room-overlay"></div>
    <div class="room-info">
      <div class="room-name">${room.name}</div>
      <div class="room-price">${room.price}</div>
      ${room.detail ? `<p class="room-detail">${room.detail}</p>` : ''}
    </div>
    <div class="room-arrow">→</div>
  </a>
`).join('');

const renderRoomFeatureList = (features) => features.map((feature) => `<span>${feature}</span>`).join('');

const renderRoomGallery = (room, sharedGallery) => {
  const gallery = [
    { title: room.name, image: room.image },
    { title: `Salle de bain - ${room.name}`, image: room.bathroomImage },
    ...sharedGallery
  ];

  return gallery.map((item, index) => `
    <article class="room-gallery-card${index === 0 ? ' room-gallery-card-large' : ''}">
      <img src="${item.image}" alt="${item.title}">
      <span>${item.title}</span>
    </article>
  `).join('');
};

const renderExperiences = (items) => items.map((item, index) => `
  <div class="exp-card reveal${index > 0 ? ` reveal-delay-${index}` : ''}">
    <div class="exp-icon"></div>
    <div class="exp-num">${item.number}</div>
    <div class="exp-title">${item.title}</div>
    <p class="exp-text">${item.text}</p>
  </div>
`).join('');

const renderGallery = (items) => items.map((item) => `
  <div class="gallery-item">
    ${renderVisualMedia(item, 'gallery-item-bg')}
    <div class="gallery-label">${item.label}</div>
  </div>
`).join('');

const renderFooterColumns = (columns) => columns.map((column) => `
  <div class="footer-col">
    <h4>${column.title}</h4>
    <ul>
      ${column.items.map((item) => {
        if (typeof item === 'string') return `<li>${item}</li>`;
        return `<li><a href="${item.href}">${item.label}</a></li>`;
      }).join('')}
    </ul>
  </div>
`).join('');

const renderLoginHighlights = (items) => items.map((item) => `<span>${item}</span>`).join('');
const renderRestaurantMenu = (items) => items.map((item, index) => `
  <article class="restaurant-menu-card reveal${index > 0 ? ` reveal-delay-${Math.min(index, 4)}` : ''}">
    <span class="restaurant-menu-num">${item.course}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  </article>
`).join('');

const renderRestaurantGallery = (items) => items.map((item) => `
  <div class="restaurant-gallery-item ${item.className || ''}">
    ${renderVisualMedia(item, 'restaurant-gallery-media')}
    <div class="restaurant-gallery-overlay">
      <span>${item.title}</span>
    </div>
  </div>
`).join('');

const renderRestaurantNotes = (items) => items.map((item) => `<span>${item}</span>`).join('');
const renderSignatureDishes = (items) => items.map((item) => `
  <div class="restaurant-signature-item">
    <h4>${item.name}</h4>
    <p>${item.detail}</p>
  </div>
`).join('');
const renderMenuColumns = (courses) => courses.map((course, index) => `
  <article class="menu-page-column reveal${index > 0 ? ` reveal-delay-${Math.min(index, 4)}` : ''}">
    <h3>${course.title}</h3>
    <div class="menu-page-list">
      ${course.items.map((item) => `
        <div class="menu-page-row">
          <div>
            <h4>${item.name}</h4>
          </div>
          <span>${item.price}</span>
        </div>
      `).join('')}
    </div>
  </article>
`).join('');

const renderMenuVisuals = (items) => items.map((item) => `
  <div class="menu-visual-card ${item.className || ''}">
    ${renderVisualMedia(item, 'menu-visual-media')}
    <div class="menu-visual-overlay">
      <span>${item.title}</span>
    </div>
  </div>
`).join('');

const renderTastingSteps = (items) => items.map((item) => `<span>${item}</span>`).join('');
const renderSpaRituals = (items) => items.map((item, index) => `
  <article class="spa-ritual-card reveal${index > 0 ? ` reveal-delay-${Math.min(index, 4)}` : ''}">
    <span class="spa-ritual-num">${item.number}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  </article>
`).join('');

const renderSpaTreatments = (items) => items.map((item) => `
  <div class="spa-treatment-row">
    <div>
      <h4>${item.title}</h4>
      <p>${item.detail}</p>
    </div>
    <span>${item.price}</span>
  </div>
`).join('');

const renderSpaGallery = (items) => items.map((item) => `
  <div class="spa-gallery-item ${item.className || ''}">
    ${renderVisualMedia(item, 'spa-gallery-media')}
    <div class="restaurant-gallery-overlay">
      <span>${item.title}</span>
    </div>
  </div>
`).join('');

const renderActivityFeatures = (items) => items.map((item, index) => `
  <article class="spa-ritual-card reveal${index > 0 ? ` reveal-delay-${Math.min(index, 4)}` : ''}">
    <span class="spa-ritual-num">${item.number}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  </article>
`).join('');

const renderActivityHighlights = (items) => items.map((item) => `
  <div class="spa-treatment-row">
    <div>
      <h4>${item.title}</h4>
      <p>${item.detail}</p>
    </div>
    <span>${item.price}</span>
  </div>
`).join('');

const renderActivityGallery = (items) => items.map((item) => `
  <div class="spa-gallery-item ${item.className || ''}">
    ${renderVisualMedia(item, 'spa-gallery-media')}
    <div class="restaurant-gallery-overlay">
      <span>${item.title}</span>
    </div>
  </div>
`).join('');
const renderSpaHours = (items) => items.map((item) => `
  <div class="spa-hours-row">
    <span>${item.label}</span>
    <strong>${item.value}</strong>
  </div>
`).join('');

const renderSignupFields = (data) => `
  <div class="login-grid-two">
    <div class="login-field">
      <label for="signup-firstname">${data.firstNameLabel}</label>
      <input id="signup-firstname" name="firstName" type="text" placeholder="${data.firstNamePlaceholder}" required>
    </div>
    <div class="login-field">
      <label for="signup-lastname">${data.lastNameLabel}</label>
      <input id="signup-lastname" name="lastName" type="text" placeholder="${data.lastNamePlaceholder}" required>
    </div>
  </div>
  <div class="login-grid-two">
    <div class="login-field">
      <label for="signup-email">${data.emailLabel}</label>
      <input id="signup-email" name="email" type="email" placeholder="${data.emailPlaceholder}" required>
    </div>
    <div class="login-field">
      <label for="signup-phone">${data.phoneLabel}</label>
      <input id="signup-phone" name="phone" type="tel" placeholder="${data.phonePlaceholder}">
    </div>
  </div>
  <div class="login-grid-two">
    <div class="login-field">
      <label for="signup-password">${data.passwordLabel}</label>
      <input id="signup-password" name="password" type="password" placeholder="${data.passwordPlaceholder}" minlength="6" required>
    </div>
    <div class="login-field">
      <label for="signup-confirm">${data.confirmPasswordLabel}</label>
      <input id="signup-confirm" name="confirmPassword" type="password" placeholder="${data.confirmPasswordPlaceholder}" minlength="6" required>
    </div>
  </div>
`;

export function renderApp(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand, '#')}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="hero" id="hero">
      <div class="hero-bg" id="heroBg">
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.18" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect x="300" y="120" width="1000" height="720" fill="#f0e8dc" opacity="0.6"/>
          <rect x="300" y="120" width="1000" height="30" fill="#e8ddd0"/>
          <rect x="300" y="800" width="1000" height="40" fill="#e8ddd0"/>
          <g fill="none" stroke="#c9a96e" stroke-width="1.5" opacity="0.8">
            <rect x="360" y="180" width="90" height="120" rx="2"/>
            <path d="M360 240 Q405 220 450 240"/>
            <rect x="495" y="180" width="90" height="120" rx="2"/>
            <path d="M495 240 Q540 220 585 240"/>
            <rect x="630" y="180" width="90" height="120" rx="2"/>
            <path d="M630 240 Q675 220 720 240"/>
            <rect x="765" y="180" width="90" height="120" rx="2"/>
            <path d="M765 240 Q810 220 855 240"/>
            <rect x="900" y="180" width="90" height="120" rx="2"/>
            <path d="M900 240 Q945 220 990 240"/>
            <rect x="1035" y="180" width="90" height="120" rx="2"/>
            <path d="M1035 240 Q1080 220 1125 240"/>
            <rect x="1170" y="180" width="90" height="120" rx="2"/>
            <path d="M1170 240 Q1215 220 1260 240"/>
          </g>
          <g fill="none" stroke="#c9a96e" stroke-width="1.5" opacity="0.6">
            <rect x="360" y="340" width="90" height="110" rx="2"/>
            <rect x="495" y="340" width="90" height="110" rx="2"/>
            <rect x="630" y="340" width="90" height="110" rx="2"/>
            <rect x="765" y="340" width="90" height="110" rx="2"/>
            <rect x="900" y="340" width="90" height="110" rx="2"/>
            <rect x="1035" y="340" width="90" height="110" rx="2"/>
            <rect x="1170" y="340" width="90" height="110" rx="2"/>
          </g>
          <g fill="none" stroke="#c9a96e" stroke-width="1" opacity="0.45">
            <rect x="380" y="490" width="70" height="90" rx="1"/>
            <rect x="510" y="490" width="70" height="90" rx="1"/>
            <rect x="645" y="490" width="70" height="90" rx="1"/>
            <rect x="780" y="490" width="70" height="90" rx="1"/>
            <rect x="915" y="490" width="70" height="90" rx="1"/>
            <rect x="1050" y="490" width="70" height="90" rx="1"/>
            <rect x="1180" y="490" width="70" height="90" rx="1"/>
          </g>
          <path d="M680 840 L680 640 Q800 580 920 640 L920 840Z" fill="none" stroke="#c9a96e" stroke-width="2" opacity="0.7"/>
          <rect x="720" y="680" width="60" height="160" fill="rgba(201,169,110,0.12)"/>
          <rect x="820" y="680" width="60" height="160" fill="rgba(201,169,110,0.12)"/>
          <line x1="300" y1="170" x2="1300" y2="170" stroke="#c9a96e" stroke-width="1" opacity="0.4"/>
          <line x1="300" y1="330" x2="1300" y2="330" stroke="#c9a96e" stroke-width="1" opacity="0.3"/>
          <line x1="300" y1="480" x2="1300" y2="480" stroke="#c9a96e" stroke-width="1" opacity="0.25"/>
        </svg>
      </div>
      <div class="hero-content">
        <p class="hero-eyebrow">${data.hero.eyebrow}</p>
        <h1 class="hero-title">${data.hero.title}<br><em>${data.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.hero.subtitle}</p>
        <div class="hero-actions">
          <a href="chambres.html" class="btn-primary">${data.hero.primaryCta}</a>
          <a href="#login" class="btn-ghost">${data.auth.heroCta}</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <div class="marquee-section">
      <div class="marquee-track" id="marquee">
        ${renderMarquee(data.marqueeItems)}
      </div>
    </div>

    <section class="about" id="about">
      <div class="about-visual">
        <div class="about-img" id="aboutImg">
          <div class="fake-lobby">
            <div class="lobby-column" style="left:15%;height:60%"></div>
            <div class="lobby-column" style="left:35%;height:65%"></div>
            <div class="lobby-column" style="right:35%;height:65%"></div>
            <div class="lobby-column" style="right:15%;height:60%"></div>
            <div class="lobby-arch" style="left:10%;top:15%;width:30%;height:50%"></div>
            <div class="lobby-arch" style="right:10%;top:15%;width:30%;height:50%"></div>
            <div class="chandelier">
              <div class="chandelier-chain"></div>
              <div class="chandelier-body"></div>
              <div class="chandelier-glow"></div>
            </div>
            <div class="lobby-floor"></div>
            <div style="position:absolute;top:18%;left:25%;width:50%;height:1px;background:rgba(201,169,110,0.4)"></div>
            <div style="position:absolute;top:38%;left:20%;width:60%;height:1px;background:rgba(201,169,110,0.25)"></div>
          </div>
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${data.about.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">L'excellence au coeur<br>de <em>${data.about.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${data.about.body}</p>
        <a href="#" class="btn-ghost reveal reveal-delay-3" style="color:var(--charcoal);font-size:0.72rem">${data.about.cta}</a>
        <div class="stats reveal reveal-delay-4">
          ${renderStats(data.about.stats)}
        </div>
      </div>
    </section>

    <section class="rooms" id="rooms">
      <div class="rooms-header">
        <div class="section-tag reveal" style="justify-content:center">${data.rooms.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1">Des espaces<br><em>${data.rooms.accent}</em></h2>
      </div>
      <div class="rooms-grid reveal">
        ${renderRooms(data.rooms.items)}
      </div>
    </section>

    <section class="experience" id="experiences">
      <div class="experience-bg" id="expBg"></div>
      <div style="text-align:center;margin-bottom:80px;position:relative;z-index:1;">
        <div class="section-tag reveal" style="justify-content:center;color:rgba(201,169,110,0.7)">${data.experiences.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">L'experience<br><em style="color:var(--gold-light)">${data.experiences.accent}</em></h2>
      </div>
      <div class="experience-grid">
        ${renderExperiences(data.experiences.items)}
      </div>
    </section>

    <section class="gallery">
      <div class="gallery-header">
        <div class="section-tag reveal">${data.gallery.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1">Un monde<br><em>${data.gallery.accent}</em></h2>
      </div>
      <div class="gallery-strip">
        ${renderGallery(data.gallery.items)}
      </div>
    </section>

    <section class="login-section" id="login">
      <div class="login-shell reveal">
        <div class="login-visual">
          <span class="login-badge">${data.auth.badge}</span>
          <div class="login-visual-inner">
            <div class="section-tag" style="color:rgba(201,169,110,0.78)">${data.auth.sectionTag}</div>
            <h2 class="login-title">${data.auth.visualTitle}</h2>
            <p class="login-text">${data.auth.visualText}</p>
            <div class="login-highlights">
              ${renderLoginHighlights(data.auth.highlights)}
            </div>
          </div>
          <div class="login-card-ornament">
            <div class="login-card-line"></div>
            <div class="login-card-chip"></div>
            <p>${data.footer.brand}</p>
          </div>
        </div>
        <div class="login-form-panel">
          <div class="section-tag reveal" style="justify-content:flex-start">${data.auth.sectionTag}</div>
          <h2 class="res-title reveal reveal-delay-1">Connectez-vous a votre <em>${data.auth.accent}</em></h2>
          <p class="res-sub reveal reveal-delay-2">${data.auth.subtitle}</p>
          <form class="login-form reveal reveal-delay-3" data-login-form>
            <div class="login-field">
              <label for="login-email">${data.auth.emailLabel}</label>
              <input id="login-email" name="email" type="email" placeholder="${data.auth.emailPlaceholder}" required>
            </div>
            <div class="login-field">
              <label for="login-password">${data.auth.passwordLabel}</label>
              <input id="login-password" name="password" type="password" placeholder="${data.auth.passwordPlaceholder}" required>
            </div>
            <div class="login-meta">
              <label class="login-checkbox">
                <input type="checkbox">
                <span>${data.auth.rememberLabel}</span>
              </label>
              <a href="#" class="login-link">${data.auth.forgotLabel}</a>
            </div>
            <div class="login-actions">
              <button type="submit" class="btn-primary login-submit">${data.auth.submitLabel}</button>
              <a href="${data.auth.signupHref}" class="btn-ghost login-secondary">${data.auth.secondaryLabel}</a>
            </div>
            <p class="auth-status" data-auth-status aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>

    <section class="quote-section">
      <div class="quote-parallax-bg" id="quoteBg">
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.06" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pat" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect x="10" y="10" width="60" height="60" fill="none" stroke="#c9a96e" stroke-width="0.5"/>
            <circle cx="40" cy="40" r="20" fill="none" stroke="#c9a96e" stroke-width="0.3"/>
          </pattern>
          <rect width="800" height="400" fill="url(#pat)"/>
        </svg>
      </div>
      <div class="quote-content reveal">
        <span class="quote-mark">"</span>
        <p class="quote-text">${data.quote.text}</p>
        <p class="quote-author">- ${data.quote.author}</p>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderSignupPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav" class="scrolled auth-nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="index.html#login">Connexion</a></li>
        <li><a href="chambres.html">Chambres</a></li>
      </ul>
      <a href="${data.auth.loginHref}" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="login-section auth-section">
      <div class="login-shell auth-shell-compact reveal visible">
        <div class="login-visual">
          <span class="login-badge">${data.signup.badge}</span>
          <div class="login-visual-inner">
            <div class="section-tag" style="color:rgba(201,169,110,0.78)">${data.signup.sectionTag}</div>
            <h1 class="login-title">${data.signup.visualTitle}</h1>
            <p class="login-text">${data.signup.visualText}</p>
            <div class="login-highlights">
              ${renderLoginHighlights(data.signup.highlights)}
            </div>
          </div>
          <div class="login-card-ornament">
            <div class="login-card-line"></div>
            <div class="login-card-chip"></div>
            <p>${data.footer.brand}</p>
          </div>
        </div>
        <div class="login-form-panel">
          <div class="section-tag" style="justify-content:flex-start">${data.signup.sectionTag}</div>
          <h2 class="res-title">Creez votre <em>${data.signup.accent}</em></h2>
          <p class="res-sub">${data.auth.subtitle}</p>
          <form class="login-form signup-form" data-signup-form>
            ${renderSignupFields(data.signup)}
            <label class="login-checkbox login-checkbox-wide">
              <input name="consent" type="checkbox" required>
              <span>${data.signup.consentLabel}</span>
            </label>
            <div class="login-actions">
              <button type="submit" class="btn-primary login-submit">${data.signup.submitLabel}</button>
              <a href="${data.auth.loginHref}" class="btn-ghost login-secondary">${data.signup.secondaryLabel}</a>
            </div>
            <p class="auth-status" data-auth-status aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  `;
}

const renderAccountReservations = (reservations) => {
  if (!reservations.length) {
    return `
      <div class="account-empty">
        <h3>Aucune reservation pour le moment</h3>
        <p>Vos prochaines demandes de sejour apparaitront ici apres une reservation.</p>
        <a href="chambres.html" class="btn-primary">Choisir une chambre</a>
      </div>
    `;
  }

  return reservations.map((reservation) => `
    <article class="account-reservation">
      <div>
        <span class="account-status">${reservation.status}</span>
        <h3>${reservation.roomName || 'Sejour Julemma'}</h3>
        <p>${reservation.travelers}</p>
      </div>
      <div class="account-dates">
        <span>Arrivee<br><strong>${reservation.arrival}</strong></span>
        <span>Depart<br><strong>${reservation.departure}</strong></span>
        ${reservation.totalPrice ? `<span>Total<br><strong>${Number(reservation.totalPrice).toLocaleString('fr-CH')} CHF</strong></span>` : ''}
      </div>
    </article>
  `).join('');
};

export function renderAccountPage(data, session, reservations) {
  const user = session.user;
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ');

  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav" class="scrolled auth-nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="chambres.html">Chambres</a></li>
        <li><a href="restaurant.html">Restaurant</a></li>
      </ul>
      <a href="account.html" class="nav-cta" data-auth-link>${fullName}</a>
    </nav>

    <section class="account-page">
      <div class="account-hero">
        <div>
          <div class="section-tag" style="justify-content:flex-start">Espace personnel</div>
          <h1 class="account-title">Bienvenue, <em>${user.firstName}</em></h1>
          <p class="account-subtitle">Retrouvez vos reservations, vos informations et vos demandes en cours.</p>
        </div>
        <button type="button" class="btn-ghost account-logout" data-logout>Deconnexion</button>
      </div>

      <div class="account-grid">
        <aside class="account-profile">
          <h2>Mes informations</h2>
          <dl>
            <div>
              <dt>Nom</dt>
              <dd>${fullName}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>${user.email}</dd>
            </div>
            <div>
              <dt>Telephone</dt>
              <dd>${user.phone || 'Non renseigne'}</dd>
            </div>
          </dl>
        </aside>

        <section class="account-reservations">
          <div class="account-section-heading">
            <div>
              <span class="section-tag" style="justify-content:flex-start">Reservations</span>
              <h2>Mes sejours</h2>
            </div>
            <a href="chambres.html" class="btn-ghost account-small-link">Nouvelle reservation</a>
          </div>
          <div class="account-reservation-list">
            ${renderAccountReservations(reservations)}
          </div>
        </section>
      </div>
    </section>
  `;
}

export function renderRoomsPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="activity-hero">
      <div class="rooms-page-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.rooms.page.eyebrow}</p>
        <h1 class="hero-title">${data.rooms.page.title}<br><em>${data.rooms.page.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.rooms.page.subtitle}</p>
        <div class="hero-actions">
          <a href="chambres.html" class="btn-primary">Choisir une chambre</a>
          <a href="#rooms-list" class="btn-ghost">Voir les chambres</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="rooms-page-intro">
      <div class="rooms-page-intro-inner reveal">
        <div class="section-tag" style="justify-content:center">${data.rooms.page.introTag}</div>
        <h2 class="rooms-title">${data.rooms.page.introTitle}</h2>
        <p class="res-sub">${data.rooms.page.introText}</p>
      </div>
    </section>

    <section class="rooms rooms-page-grid" id="rooms-list">
      <div class="rooms-grid reveal">
        ${renderRooms(data.rooms.items)}
      </div>
    </section>

    <section class="restaurant-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">Reservation</div>
        <h2 class="res-title" style="color:var(--warm-white)">Preparez votre sejour</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">Selectionnez vos dates et laissez notre equipe confirmer les disponibilites.</p>
        <div class="restaurant-booking-actions">
          <a href="#rooms-list" class="btn-primary">Choisir une chambre</a>
          <a href="contact.html" class="btn-ghost">Nous contacter</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderRoomDetailPage(data, room) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="room-detail-hero">
      <img src="${room.image}" alt="${room.name}" class="room-detail-hero-img" id="heroBg">
      <div class="room-detail-hero-overlay"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${room.capacity} - ${room.surface}</p>
        <h1 class="hero-title">${room.name}</h1>
        <p class="hero-subtitle">${room.detail}</p>
        <div class="hero-actions">
          <a href="#room-booking" class="btn-primary">Reserver cette chambre</a>
          <a href="chambres.html" class="btn-ghost">Toutes les chambres</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="room-detail-intro">
      <div class="room-detail-copy reveal">
        <div class="section-tag" style="justify-content:flex-start">Votre chambre</div>
        <h2 class="rooms-title">${room.price}</h2>
        <p class="res-sub">${room.detail}</p>
      </div>
      <div class="room-feature-list reveal reveal-delay-1">
        ${renderRoomFeatureList(room.features)}
      </div>
    </section>

    <section class="room-gallery-section">
      <div class="gallery-header">
        <div class="section-tag reveal">Galerie</div>
        <h2 class="rooms-title reveal reveal-delay-1">Chambre, salle de bain<br><em>et maison Julemma</em></h2>
      </div>
      <div class="room-gallery-grid reveal">
        ${renderRoomGallery(room, data.rooms.sharedGallery)}
      </div>
    </section>

    <section class="room-booking-section" id="room-booking">
      <div class="room-booking-panel reveal">
        <div>
          <div class="section-tag" style="justify-content:flex-start">Reservation</div>
          <h2 class="res-title">Choisissez vos dates</h2>
          <p class="res-sub">${room.name} - confirmation selon disponibilites.</p>
        </div>
        <form class="room-booking-form" data-room-booking-form data-room-name="${room.name}" data-base-price="${room.basePrice}" data-max-adults="${room.maxAdults}" data-max-children="${room.maxChildren}">
          <input name="arrival" type="hidden" required>
          <input name="departure" type="hidden" required>
          <input name="adults" type="hidden" value="2">
          <input name="children" type="hidden" value="0">

          <div class="booking-selection">
            <button type="button" data-date-trigger="arrival">
              <span>Arrivee</span>
              <strong data-arrival-label>Choisir</strong>
            </button>
            <button type="button" data-date-trigger="departure">
              <span>Depart</span>
              <strong data-departure-label>Choisir</strong>
            </button>
          </div>

          <div class="booking-calendar" data-booking-calendar hidden>
            <div class="booking-calendar-head">
              <button type="button" class="calendar-nav" data-calendar-prev aria-label="Mois precedent">‹</button>
              <strong data-calendar-label></strong>
              <button type="button" class="calendar-nav" data-calendar-next aria-label="Mois suivant">›</button>
            </div>
            <div class="booking-weekdays">
              <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
            </div>
            <div class="booking-calendar-grid" data-calendar-grid></div>
          </div>

          <div class="booking-guests">
            <div class="guest-row">
              <div>
                <strong>Adultes</strong>
                <span>Maximum ${room.maxAdults}</span>
              </div>
              <div class="guest-stepper">
                <button type="button" data-guest-minus="adults">-</button>
                <span data-guest-count="adults">2</span>
                <button type="button" data-guest-plus="adults">+</button>
              </div>
            </div>
            <div class="guest-row">
              <div>
                <strong>Enfants</strong>
                <span>Maximum ${room.maxChildren}</span>
              </div>
              <div class="guest-stepper">
                <button type="button" data-guest-minus="children">-</button>
                <span data-guest-count="children">0</span>
                <button type="button" data-guest-plus="children">+</button>
              </div>
            </div>
          </div>

          <div class="booking-price-box">
            <span data-price-detail>Selectionnez vos dates.</span>
            <strong data-price-total>${room.basePrice} CHF</strong>
          </div>

          <button type="submit" class="btn-primary login-submit">Demander la reservation</button>
          <p class="auth-status" data-booking-status aria-live="polite"></p>
        </form>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderRestaurantPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="restaurant-hero">
      <div class="restaurant-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.restaurant.hero.eyebrow}</p>
        <h1 class="hero-title">${data.restaurant.hero.title}<br><em>${data.restaurant.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.restaurant.hero.subtitle}</p>
        <div class="hero-actions">
          <a href="#restaurant-booking" class="btn-primary">Reserver une table</a>
          <a href="${data.restaurant.menuHref}" class="btn-ghost">Decouvrir le menu</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="restaurant-story">
      <div class="restaurant-story-visual">
        <div class="restaurant-story-image" id="aboutImg">
          <img src="${data.restaurant.story.image}" alt="Salle principale du restaurant Julemma" class="story-media-image">
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${data.restaurant.story.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">Une table<br><em>${data.restaurant.story.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${data.restaurant.story.body}</p>
        <div class="restaurant-note-list reveal reveal-delay-3">
          ${renderRestaurantNotes(data.restaurant.story.notes)}
        </div>
      </div>
    </section>

    <section class="restaurant-signature">
      <div class="experience-bg" id="expBg"></div>
      <div class="restaurant-signature-copy">
        <div class="section-tag reveal" style="color:rgba(201,169,110,0.78)">${data.restaurant.signature.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">${data.restaurant.signature.title}</h2>
        <p class="restaurant-signature-text reveal reveal-delay-2">${data.restaurant.signature.body}</p>
      </div>
      <div class="restaurant-signature-grid reveal reveal-delay-3">
        ${renderSignatureDishes(data.restaurant.signature.dishes)}
      </div>
    </section>

    <section class="restaurant-menu" id="restaurant-menu">
      <div class="gallery-header">
        <div class="section-tag reveal">${data.restaurant.menu.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1">Le rythme<br><em>du diner</em></h2>
      </div>
      <div class="restaurant-menu-grid">
        ${renderRestaurantMenu(data.restaurant.menu.items)}
      </div>
    </section>

    <section class="restaurant-gallery">
      <div class="restaurant-gallery-grid reveal">
        ${renderRestaurantGallery(data.restaurant.gallery)}
      </div>
    </section>

    <section class="restaurant-booking" id="restaurant-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">${data.restaurant.menu.tag}</div>
        <h2 class="res-title" style="color:var(--warm-white)">${data.restaurant.reservation.title}</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">${data.restaurant.reservation.text}</p>
        <div class="restaurant-booking-actions">
          <a href="contact.html" class="btn-primary">${data.restaurant.reservation.primary}</a>
          <a href="${data.restaurant.menuHref}" class="btn-ghost">${data.restaurant.reservation.secondary}</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderMenuPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="menu-page-hero">
      <div class="menu-page-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.menuPage.hero.eyebrow}</p>
        <h1 class="hero-title">${data.menuPage.hero.title}<br><em>${data.menuPage.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.menuPage.hero.subtitle}</p>
        <div class="hero-actions">
          <a href="restaurant.html#restaurant-booking" class="btn-primary">Reserver une table</a>
          <a href="#menu-carte" class="btn-ghost">Voir les plats</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="restaurant-story">
      <div class="restaurant-story-visual">
        <div class="restaurant-story-image" id="aboutImg">
          <div class="menu-page-composition">
            <div class="menu-card-shadow"></div>
            <div class="menu-card-panel"></div>
            <div class="menu-garnish garnish-one"></div>
            <div class="menu-garnish garnish-two"></div>
            <div class="menu-garnish garnish-three"></div>
          </div>
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${data.menuPage.intro.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">Une carte<br><em>${data.menuPage.intro.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${data.menuPage.intro.body}</p>
        <div class="restaurant-note-list reveal reveal-delay-3">
          ${renderRestaurantNotes(data.menuPage.intro.notes)}
        </div>
      </div>
    </section>

    <section class="menu-page-carte" id="menu-carte">
      <div class="gallery-header">
        <div class="section-tag reveal">La Carte</div>
        <h2 class="rooms-title reveal reveal-delay-1">Choisissez votre<br><em>tempo</em></h2>
      </div>
      <div class="menu-page-grid">
        ${renderMenuColumns(data.menuPage.courses)}
      </div>
    </section>

    <section class="menu-page-visuals">
      <div class="menu-page-visual-grid reveal">
        ${renderMenuVisuals(data.menuPage.visuals)}
      </div>
    </section>

    <section class="menu-page-tasting">
      <div class="experience-bg" id="expBg"></div>
      <div class="restaurant-signature-copy">
        <div class="section-tag reveal" style="color:rgba(201,169,110,0.78)">${data.menuPage.tasting.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">${data.menuPage.tasting.title}</h2>
        <p class="restaurant-signature-text reveal reveal-delay-2">${data.menuPage.tasting.text}</p>
        <div class="menu-page-steps reveal reveal-delay-3">
          ${renderTastingSteps(data.menuPage.tasting.steps)}
        </div>
      </div>
    </section>

    <section class="restaurant-booking" id="restaurant-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">Reservation</div>
        <h2 class="res-title" style="color:var(--warm-white)">Composez votre diner</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">Le menu change regulierement. Cette page sert de base elegante, et tu pourras remplacer les faux visuels par tes vraies photos quand tu veux.</p>
        <div class="restaurant-booking-actions">
          <a href="restaurant.html#restaurant-booking" class="btn-primary">Retour au restaurant</a>
          <a href="contact.html" class="btn-ghost">Contacter l hotel</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderSpaPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="spa-hero">
      <div class="spa-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.spaPage.hero.eyebrow}</p>
        <h1 class="hero-title">${data.spaPage.hero.title}<br><em>${data.spaPage.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.spaPage.hero.subtitle}</p>
        <div class="hero-actions">
          <a href="#spa-booking" class="btn-primary">Reserver un soin</a>
          <a href="#spa-treatments" class="btn-ghost">Voir les soins</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="restaurant-story">
      <div class="restaurant-story-visual spa-story-visual">
        <div class="restaurant-story-image" id="aboutImg">
          <div class="spa-stone-composition">
            <div class="spa-water-ring"></div>
            <div class="spa-stone stone-one"></div>
            <div class="spa-stone stone-two"></div>
            <div class="spa-stone stone-three"></div>
            <div class="spa-leaf"></div>
          </div>
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${data.spaPage.intro.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">Un espace<br><em>${data.spaPage.intro.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${data.spaPage.intro.body}</p>
        <div class="restaurant-note-list reveal reveal-delay-3">
          ${renderRestaurantNotes(data.spaPage.intro.notes)}
        </div>
      </div>
    </section>

    <section class="spa-rituals">
      <div class="experience-bg" id="expBg"></div>
      <div class="gallery-header" style="position:relative;z-index:1;padding:0 0 60px;">
        <div class="section-tag reveal" style="color:rgba(201,169,110,0.78)">${data.spaPage.rituals.tag}</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">Le parcours<br><em style="color:var(--gold-light)">sensoriel</em></h2>
      </div>
      <div class="spa-ritual-grid">
        ${renderSpaRituals(data.spaPage.rituals.items)}
      </div>
    </section>

    <section class="spa-treatments" id="spa-treatments">
      <div class="gallery-header">
        <div class="section-tag reveal">Les Soins</div>
        <h2 class="rooms-title reveal reveal-delay-1">Une selection<br><em>sur mesure</em></h2>
      </div>
      <div class="spa-treatment-table reveal">
        ${renderSpaTreatments(data.spaPage.treatments)}
      </div>
    </section>

    <section class="spa-hours" id="spa-hours">
      <div class="spa-hours-box reveal">
        <div class="section-tag" style="justify-content:center">${data.spaPage.hours.tag}</div>
        <h2 class="res-title">Vos moments de <em>detente</em></h2>
        <div class="spa-hours-table">
          ${renderSpaHours(data.spaPage.hours.items)}
        </div>
      </div>
    </section>

    <section class="restaurant-gallery">
      <div class="spa-gallery-grid reveal">
        ${renderSpaGallery(data.spaPage.gallery)}
      </div>
    </section>

    <section class="restaurant-booking" id="spa-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">Bien-etre</div>
        <h2 class="res-title" style="color:var(--warm-white)">${data.spaPage.booking.title}</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">${data.spaPage.booking.text}</p>
        <div class="restaurant-booking-actions">
          <a href="contact.html" class="btn-primary">${data.spaPage.booking.primary}</a>
          <a href="#spa-hours" class="btn-ghost">${data.spaPage.booking.secondary}</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

function renderActivityPage(data, page, options) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="${options.heroClass}">
      <div class="${options.heroBgClass}" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${page.hero.eyebrow}</p>
        <h1 class="hero-title">${page.hero.title}<br><em>${page.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${page.hero.subtitle}</p>
        <div class="hero-actions">
          <a href="#activity-booking" class="btn-primary">${page.booking.primary}</a>
          <a href="#activity-highlights" class="btn-ghost">${page.booking.secondary}</a>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="restaurant-story">
      <div class="restaurant-story-visual ${options.visualClass}">
        <div class="restaurant-story-image" id="aboutImg">
          <div class="${options.compositionClass}">
            <div class="${options.compositionClass}-base"></div>
            <div class="${options.compositionClass}-accent one"></div>
            <div class="${options.compositionClass}-accent two"></div>
            <div class="${options.compositionClass}-accent three"></div>
          </div>
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${page.intro.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">Une experience<br><em>${page.intro.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${page.intro.body}</p>
        <div class="restaurant-note-list reveal reveal-delay-3">
          ${renderRestaurantNotes(page.intro.notes)}
        </div>
      </div>
    </section>

    <section class="spa-rituals">
      <div class="experience-bg" id="expBg"></div>
      <div class="gallery-header" style="position:relative;z-index:1;padding:0 0 60px;">
        <div class="section-tag reveal" style="color:rgba(201,169,110,0.78)">Experience</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">Le rythme<br><em style="color:var(--gold-light)">Julemma</em></h2>
      </div>
      <div class="spa-ritual-grid">
        ${renderActivityFeatures(page.features)}
      </div>
    </section>

    <section class="spa-treatments" id="activity-highlights">
      <div class="gallery-header">
        <div class="section-tag reveal">Selection</div>
        <h2 class="rooms-title reveal reveal-delay-1">Les instants<br><em>phares</em></h2>
      </div>
      <div class="spa-treatment-table reveal">
        ${renderActivityHighlights(page.highlights)}
      </div>
    </section>

    <section class="restaurant-gallery">
      <div class="spa-gallery-grid reveal">
        ${renderActivityGallery(page.gallery)}
      </div>
    </section>

    <section class="restaurant-booking" id="activity-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">Experience</div>
        <h2 class="res-title" style="color:var(--warm-white)">${page.booking.title}</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">${page.booking.text}</p>
        <div class="restaurant-booking-actions">
          <a href="contact.html" class="btn-primary">${page.booking.primary}</a>
          <a href="index.html#login" class="btn-ghost">${page.booking.secondary}</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderRooftopPage(data) {
  return renderActivityPage(data, data.rooftopPage, {
    heroClass: 'activity-hero rooftop-hero',
    heroBgClass: 'activity-hero-bg rooftop-hero-bg',
    visualClass: 'activity-visual rooftop-visual',
    compositionClass: 'rooftop-composition'
  });
}

export function renderEventsPage(data) {
  return renderActivityPage(data, data.eventsPage, {
    heroClass: 'activity-hero events-hero',
    heroBgClass: 'activity-hero-bg events-hero-bg',
    visualClass: 'activity-visual events-visual',
    compositionClass: 'events-composition'
  });
}

export function renderConciergePage(data) {
  return renderActivityPage(data, data.conciergePage, {
    heroClass: 'activity-hero concierge-hero',
    heroBgClass: 'activity-hero-bg concierge-hero-bg',
    visualClass: 'activity-visual concierge-visual',
    compositionClass: 'concierge-composition'
  });
}

export function renderWineCellarPage(data) {
  return renderActivityPage(data, data.wineCellarPage, {
    heroClass: 'activity-hero cellar-hero',
    heroBgClass: 'activity-hero-bg cellar-hero-bg',
    visualClass: 'activity-visual cellar-visual',
    compositionClass: 'cellar-composition'
  });
}

export function renderBallroomPage(data) {
  return renderActivityPage(data, data.ballroomPage, {
    heroClass: 'activity-hero ballroom-hero',
    heroBgClass: 'activity-hero-bg ballroom-hero-bg',
    visualClass: 'activity-visual ballroom-visual',
    compositionClass: 'ballroom-composition'
  });
}

export function renderCruisePage(data) {
  return renderActivityPage(data, data.cruisePage, {
    heroClass: 'activity-hero cruise-hero',
    heroBgClass: 'activity-hero-bg cruise-hero-bg',
    visualClass: 'activity-visual cruise-visual',
    compositionClass: 'cruise-composition'
  });
}

export function renderAboutPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="activity-hero about-hero">
      <div class="activity-hero-bg about-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.aboutPage.hero.eyebrow}</p>
        <h1 class="hero-title">${data.aboutPage.hero.title}<br><em>${data.aboutPage.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.aboutPage.hero.subtitle}</p>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="restaurant-story">
      <div class="restaurant-story-visual about-visual-page">
        <div class="restaurant-story-image" id="aboutImg">
          <div class="about-composition">
            <div class="about-composition-base"></div>
            <div class="about-composition-accent one"></div>
            <div class="about-composition-accent two"></div>
            <div class="about-composition-accent three"></div>
          </div>
        </div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">${data.aboutPage.story.tag}</div>
        <h2 class="about-heading reveal reveal-delay-1">Une adresse<br><em>${data.aboutPage.story.accent}</em></h2>
        <p class="about-body reveal reveal-delay-2">${data.aboutPage.story.body}</p>
        <div class="restaurant-note-list reveal reveal-delay-3">
          ${renderRestaurantNotes(data.aboutPage.story.notes)}
        </div>
      </div>
    </section>

    <section class="spa-rituals">
      <div class="experience-bg" id="expBg"></div>
      <div class="gallery-header" style="position:relative;z-index:1;padding:0 0 60px;">
        <div class="section-tag reveal" style="color:rgba(201,169,110,0.78)">Fondations</div>
        <h2 class="rooms-title reveal reveal-delay-1" style="color:var(--warm-white)">Ce qui guide<br><em style="color:var(--gold-light)">Julemma</em></h2>
      </div>
      <div class="spa-ritual-grid">
        ${renderActivityFeatures(data.aboutPage.pillars)}
      </div>
    </section>

    <section class="about-figures">
      <div class="reservation-box reveal">
        <div class="section-tag" style="justify-content:center">Repères</div>
        <h2 class="res-title">Quelques chiffres <em>clés</em></h2>
        <div class="stats" style="justify-content:center">
          ${renderStats(data.aboutPage.figures)}
        </div>
      </div>
    </section>

    <section class="restaurant-booking">
      <div class="quote-parallax-bg" id="quoteBg"></div>
      <div class="restaurant-booking-box reveal">
        <div class="section-tag" style="justify-content:center;color:rgba(201,169,110,0.86)">Maison</div>
        <h2 class="res-title" style="color:var(--warm-white)">${data.aboutPage.closing.title}</h2>
        <p class="res-sub" style="color:rgba(253,250,246,0.65)">${data.aboutPage.closing.text}</p>
        <div class="restaurant-booking-actions">
          <a href="contact.html" class="btn-primary">${data.aboutPage.closing.primary}</a>
          <a href="chambres.html" class="btn-ghost">${data.aboutPage.closing.secondary}</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

export function renderContactPage(data) {
  return `
    <div class="cursor" id="cursor"></div>
    <div class="cursor-ring" id="cursorRing"></div>

    <nav id="nav">
      ${renderLogo(data.footer.brand)}
      <ul class="nav-links">
        ${renderNav(data.navLinks)}
      </ul>
      <a href="index.html#login" class="nav-cta" data-auth-link data-default-text="${data.auth.navCta}">${data.auth.navCta}</a>
    </nav>

    <section class="activity-hero contact-hero">
      <div class="activity-hero-bg contact-hero-bg" id="heroBg"></div>
      <div class="restaurant-hero-content">
        <p class="hero-eyebrow">${data.contactPage.hero.eyebrow}</p>
        <h1 class="hero-title">${data.contactPage.hero.title}<br><em>${data.contactPage.hero.titleAccent}</em></h1>
        <p class="hero-subtitle">${data.contactPage.hero.subtitle}</p>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <section class="contact-layout">
      <div class="contact-card reveal">
        <div class="section-tag">${data.contactPage.details.tag}</div>
        <div class="contact-block">
          <h3>${data.contactPage.details.addressTitle}</h3>
          <p>${data.contactPage.details.address}</p>
        </div>
        <div class="contact-block">
          <h3>${data.contactPage.details.phoneTitle}</h3>
          <p>${data.contactPage.details.phone}</p>
        </div>
        <div class="contact-block">
          <h3>${data.contactPage.details.emailTitle}</h3>
          <p>${data.contactPage.details.email}</p>
        </div>
      </div>
      <div class="contact-form-box reveal reveal-delay-1">
        <div class="section-tag">${data.contactPage.form.tag}</div>
        <h2 class="res-title">${data.contactPage.form.title}</h2>
        <form class="login-form signup-form">
          <div class="login-grid-two">
            <div class="login-field">
              <label>${data.contactPage.form.nameLabel}</label>
              <input type="text" placeholder="${data.contactPage.form.namePlaceholder}">
            </div>
            <div class="login-field">
              <label>${data.contactPage.form.emailLabel}</label>
              <input type="email" placeholder="${data.contactPage.form.emailPlaceholder}">
            </div>
          </div>
          <div class="login-field">
            <label>${data.contactPage.form.subjectLabel}</label>
            <input type="text" placeholder="${data.contactPage.form.subjectPlaceholder}">
          </div>
          <div class="login-field">
            <label>${data.contactPage.form.messageLabel}</label>
            <textarea class="contact-textarea" placeholder="${data.contactPage.form.messagePlaceholder}"></textarea>
          </div>
          <button type="submit" class="btn-primary login-submit">${data.contactPage.form.submitLabel}</button>
        </form>
      </div>
    </section>

    <section class="spa-hours">
      <div class="spa-hours-box reveal">
        <div class="section-tag" style="justify-content:center">Disponibilites</div>
        <h2 class="res-title">Horaires de <em>contact</em></h2>
        <div class="spa-hours-table">
          ${data.contactPage.hours.map((item) => `
            <div class="spa-hours-row">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${data.footer.brand}</div>
          <p class="footer-tagline">${data.footer.address}<br>${data.footer.phone}<br>${data.footer.email}</p>
        </div>
        ${renderFooterColumns(data.footer.columns)}
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">${data.footer.copy}</p>
        <div class="footer-social">
          ${data.footer.social.map((item) => `<a href="#">${item}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}
