import { initializeCart } from './cart.js';
import { initializeProductGallery, initializeSite } from './site.js';
import { initializeOrderValidation } from './validation.js';

initializeSite();
initializeProductGallery();

if (document.querySelector('#cart-items')) {
  initializeCart();
}

const applicationForm = document.querySelector('.order-form:has(.form-message)');
if (applicationForm) {
  initializeOrderValidation(applicationForm);
}
