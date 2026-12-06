// kaufen button
var buybtn = document.getElementById('buy-button');
var box = document.getElementById('checkout-box');
var form = document.getElementById('checkout-form');
var msg = document.getElementById('checkout-message');

if (buybtn && box && form) {
  buybtn.onclick = function () {
    box.hidden = !box.hidden;
  };

  form.onsubmit = function (e) {
    e.preventDefault();
    var mail = document.getElementById('buyer-email').value.trim();
    msg.textContent = 'Bestellung abgeschlossen (Demo). Der Download-Link würde an ' + mail + ' gesendet werden.';
    msg.hidden = false;
    form.reset();
  };
}

// kontakt
var cform = document.getElementById('contact-form');
var cmsg = document.getElementById('contact-status');

if (cform && cmsg) {
  cform.onsubmit = function (e) {
    e.preventDefault();
    cmsg.textContent = 'Danke für Ihre Nachricht. Sie wurde im Demo-Modus übermittelt.';
    cmsg.hidden = false;
    cform.reset();
  };
}

// cookie banner
function openCookies(force) {
  if (!force && localStorage.getItem('cookies')) {
    return;
  }
  if (document.getElementById('cookie-banner')) {
    return;
  }

  var div = document.createElement('aside');
  div.id = 'cookie-banner';
  div.className = 'cookie-banner';
  div.setAttribute('aria-label', 'Cookie-Einstellungen');
  div.innerHTML =
    '<div class="cookie-banner-inner">' +
    '<p>Diese Website verwendet notwendige Speicherfunktionen und optionale Analyse-Cookies. Details stehen in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
    '<div class="cookie-banner-actions">' +
    '<button type="button" id="c-all">Alle akzeptieren</button>' +
    '<button type="button" id="c-min" class="button-secondary">Nur notwendige</button>' +
    '</div></div>';

  document.body.appendChild(div);
  document.body.classList.add('cookie-banner-open');

  document.getElementById('c-all').onclick = function () {
    localStorage.setItem('cookies', 'all');
    div.remove();
    document.body.classList.remove('cookie-banner-open');
  };

  document.getElementById('c-min').onclick = function () {
    localStorage.setItem('cookies', 'min');
    div.remove();
    document.body.classList.remove('cookie-banner-open');
  };
}

var cbtn = document.getElementById('cookie-settings-btn');
if (cbtn) {
  cbtn.onclick = function () {
    openCookies(true);
  };
}

openCookies(false);
