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
      `Vielen Dank für Ihre fiktive Bestellung! Der Download-Link wurde an ${email} gesendet.`;
    checkoutMessage.hidden = false;
    checkoutForm.reset();
  });
}
