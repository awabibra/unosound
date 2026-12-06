const buyButton = document.getElementById('buy-button');
const checkoutBox = document.getElementById('checkout-box');
const checkoutForm = document.getElementById('checkout-form');
const emailInput = document.getElementById('buyer-email');
const checkoutMessage = document.getElementById('checkout-message');

if (buyButton && checkoutBox && checkoutForm) {
  buyButton.addEventListener('click', () => {
    const isHidden = checkoutBox.hidden;
    checkoutBox.hidden = !isHidden;
    buyButton.setAttribute('aria-expanded', String(isHidden));
  });

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    checkoutMessage.textContent =
      `Bestellung abgeschlossen (Demo). Der Download-Link würde an ${email} gesendet werden.`;
    checkoutMessage.hidden = false;
    checkoutForm.reset();
  });
}

const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');

if (contactForm && contactStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactStatus.textContent =
      'Danke für Ihre Nachricht. Sie wurde im Demo-Modus übermittelt.';
    contactStatus.hidden = false;
    contactForm.reset();
  });
}

function showCookieBanner(force) {
  let savedChoice = null;
  try {
    savedChoice = localStorage.getItem('unosound-cookie-consent');
  } catch (e) {
    savedChoice = null;
  }

  if (!force && savedChoice) {
    return;
  }

  if (document.getElementById('cookie-banner')) {
    return;
  }

  const banner = document.createElement('aside');
  banner.id = 'cookie-banner';
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-label', 'Cookie-Einstellungen');

  const inner = document.createElement('div');
  inner.className = 'cookie-banner-inner';

  const text = document.createElement('p');
  text.textContent =
    'Diese Website verwendet notwendige Speicherfunktionen und optionale Analyse-Cookies. Sie können selbst entscheiden, welche Sie zulassen möchten. Details stehen in der ';

  const privacyLink = document.createElement('a');
  privacyLink.href = 'datenschutz.html';
  privacyLink.textContent = 'Datenschutzerklärung';
  text.appendChild(privacyLink);
  text.appendChild(document.createTextNode('.'));

  const actions = document.createElement('div');
  actions.className = 'cookie-banner-actions';

  const acceptAllButton = document.createElement('button');
  acceptAllButton.type = 'button';
  acceptAllButton.textContent = 'Alle akzeptieren';

  const acceptNecessaryButton = document.createElement('button');
  acceptNecessaryButton.type = 'button';
  acceptNecessaryButton.className = 'button-secondary';
  acceptNecessaryButton.textContent = 'Nur notwendige';

  function handleConsent(choice) {
    try {
      localStorage.setItem('unosound-cookie-consent', choice);
    } catch (e) {
      // ignore if storage is blocked
    }
    banner.remove();
    document.body.classList.remove('cookie-banner-open');
  }

  acceptAllButton.addEventListener('click', () => handleConsent('all'));
  acceptNecessaryButton.addEventListener('click', () => handleConsent('necessary'));

  actions.appendChild(acceptAllButton);
  actions.appendChild(acceptNecessaryButton);
  inner.appendChild(text);
  inner.appendChild(actions);
  banner.appendChild(inner);

  document.body.appendChild(banner);
  document.body.classList.add('cookie-banner-open');
}

const cookieSettingsBtn = document.getElementById('cookie-settings-btn');
if (cookieSettingsBtn) {
  cookieSettingsBtn.addEventListener('click', () => {
    showCookieBanner(true);
  });
}

showCookieBanner(false);
