import { products, watchProducts } from '../data/products.js';
import { initWatchGallery, setWatchImage } from './gallery.js';
import { findProductById } from './product-utils.js';

export function clearFieldError(field) {
  field.removeAttribute('aria-invalid');
  field.classList.remove(getFieldErrorClass(field));
  const error = document.getElementById(`${field.id}-error`);
  if (error) { error.textContent = ''; error.hidden = true; }
}
function getFieldErrorClass(field) {
  if (field.type === 'checkbox') return 'order-form__checkbox--error';
  if (field.tagName === 'SELECT') return 'order-form__select--error';
  if (field.tagName === 'TEXTAREA') return 'order-form__textarea--error';
  return 'order-form__input--error';
}
function getErrorMessage(field) {
  if (field.validity.valueMissing) {
    return field.type === 'checkbox' ? 'Подтвердите согласие, чтобы продолжить.' : 'Заполните обязательное поле.';
  }
  if (field.validity.typeMismatch) return 'Введите корректный e-mail, например name@example.ru.';
  if (field.validity.patternMismatch) return 'Введите телефон в формате +7 (900) 000-00-00.';
  if (field.validity.tooShort) return `Введите не менее ${field.minLength} символов.`;
  return field.validationMessage;
}
export function showFieldError(field, message = getErrorMessage(field)) {
  field.setAttribute('aria-invalid', 'true');
  field.classList.add(getFieldErrorClass(field));
  const error = document.getElementById(`${field.id}-error`);
  if (error) { error.textContent = message; error.hidden = false; }
}
export function updateFieldError(event) {
  const field = event.target;
  if (!field.hasAttribute('aria-invalid')) return;
  if (field.validity.valid) clearFieldError(field);
  else showFieldError(field);
}

export function initializeSite() {
  const params = new URLSearchParams(window.location.search);
  const selectedWatch = watchProducts[params.get('product')] || watchProducts['1'];
  const productTitle = document.getElementById('product-title');
  if (productTitle) {
    productTitle.textContent = selectedWatch.name;
    document.title = `${selectedWatch.name} — NOIR`;
    document.getElementById('product-breadcrumb').textContent = selectedWatch.name;
    document.getElementById('product-description').textContent = selectedWatch.description;
    const price = document.getElementById('product-price');
    price.textContent = selectedWatch.price;
    price.classList.toggle('product-detail__price--discount', selectedWatch.badge === 'Скидка');
    document.getElementById('product-color').textContent = selectedWatch.color;
    document.getElementById('product-category').textContent = selectedWatch.category;
    const gallery = document.getElementById('product-image').closest('[data-gallery]');
    setWatchImage(gallery, findProductById(products, Number(selectedWatch.id)));
    document.querySelectorAll("[data-spec]").forEach(el => el.textContent = selectedWatch[el.dataset.spec]);
    document.getElementById('product-order-button').dataset.product = selectedWatch.name;
  }

  const orderDialog = document.getElementById('order-dialog');
  const orderForm = document.getElementById('order-form');
  const selectedProductInput = document.getElementById('selected-product');
  const orderTopicSelect = document.getElementById('order-topic');
  const successMessage = document.getElementById('success-message');

  let dialogOpener = null;
  function clearErrors() {
    Array.from(orderForm.elements).forEach(clearFieldError);
  }
  function openOrder(name = '') {
    dialogOpener = document.activeElement;
    orderForm.reset();
    clearErrors();
    successMessage.hidden = true;
    selectedProductInput.value = name;
    orderTopicSelect.value = name ? 'product' : 'consultation';
    orderDialog.showModal();
    // Заголовок сообщает назначение окна; фон блокирует нативный dialog.
    document.getElementById('order-dialog-title').focus();
  }
  orderDialog?.addEventListener('close', () => {
    if (orderDialog.open) return;
    if (successMessage.hidden) dialogOpener?.focus();
    else successMessage.focus();
  });
  // Цикл Tab остаётся в окне, включая переход назад с заголовка.
  orderDialog?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const controls = Array.from(orderDialog.querySelectorAll('a[href], button, input, select, textarea, [tabindex="0"]'))
      .filter((element) => !element.disabled && element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === document.getElementById('order-dialog-title'))) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });
  document.querySelectorAll('.product-card__button[data-product]').forEach((button) => {
    button.addEventListener('click', () => openOrder(button.dataset.product));
  });
  document.getElementById('open-order-dialog')?.addEventListener('click', () => openOrder());
  document.getElementById('close-order-dialog')?.addEventListener('click', () => orderDialog.close());

  // На отдельной странице заявки выбранный товар берётся из адреса.
  if (orderForm && !orderDialog && watchProducts[params.get('product')]) {
    selectedProductInput.value = selectedWatch.name;
    orderTopicSelect.value = 'product';
  }
  selectedProductInput?.addEventListener('change', () => {
    const chosenProduct = Object.values(watchProducts).find((item) => item.name === selectedProductInput.value);
    orderTopicSelect.value = chosenProduct ? 'product' : 'consultation';
  });
  if (orderForm && !orderForm.querySelector('.form-message')) {
    orderForm.addEventListener('input', updateFieldError);
    orderForm.addEventListener('change', updateFieldError);
    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      successMessage.hidden = true;
      clearErrors();
      const invalidFields = Array.from(orderForm.elements).filter((field) => field.willValidate && !field.validity.valid);
      if (invalidFields.length) {
        invalidFields.forEach((field) => showFieldError(field));
        invalidFields[0].focus();
        return;
      }
      successMessage.hidden = false;
      orderForm.reset();
      if (orderDialog) orderDialog.close();
      else successMessage.focus();
    });
  }

  // Меню остаётся обычной навигацией без JS; на телефоне работает как disclosure.
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('site-navigation');
  const wideNavigation = matchMedia('(min-width: 1200px)');
  function setMenu(open, returnFocus = false) {
    navigation.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    const icon = menuButton.querySelector('span');
    menuButton.firstChild.textContent = open ? 'Закрыть ' : 'Меню ';
    icon.textContent = open ? '−' : '＋';
    if (returnFocus) menuButton.focus();
  }
  function syncMenu() {
    const focusedLink = navigation.contains(document.activeElement);
    menuButton.hidden = wideNavigation.matches;
    setMenu(wideNavigation.matches, !wideNavigation.matches && focusedLink);
  }
  if (menuButton && navigation) {
    syncMenu();
    wideNavigation.addEventListener('change', syncMenu);
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    navigation.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !wideNavigation.matches) setMenu(false, true);
    });
    navigation.addEventListener('click', event => {
      if (event.target.closest('a') && !wideNavigation.matches) setMenu(false, true);
    });
  }

  document.documentElement.classList.add('js-ready');
}

export function initializeProductGallery() {
  document.querySelectorAll('[data-gallery]').forEach(initWatchGallery);
}
