import { watchProducts } from '../data/products.js';

// Ручные карусели: без таймера, жестов с блокировкой вертикальной прокрутки и скрытых ссылок.
const angleNames = ['Спереди', 'Сбоку', 'Сзади'];
const angleFiles = ['front', 'side', 'back'];
export function setWatchImageSource(image, src) {
  image.srcset = `${src.replace('-640.png', '-320.png')} 320w, ${src} 640w`;
  image.src = src;
}

export function setWatchImage(gallery, product) {
  gallery.dataset.gallery = String(product.id);
  gallery.setAttribute('aria-label', `Ракурсы ${product.title}`);
  const image = gallery.querySelector('img');
  image.alt = `${product.title} — вид спереди, студийная визуализация`;
  setWatchImageSource(image, product.image);
}

export function initWatchGallery(gallery) {
  const id = gallery.dataset.gallery;
  const image = gallery.querySelector('img');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let index = 0;
  function show(next) {
    index = (next + 3) % 3;
    setWatchImageSource(image, `images/archive-${id}-${angleFiles[index]}-640.png`);
    image.alt = `${watchProducts[id].name} — вид ${angleNames[index].toLowerCase()}, студийная визуализация`;
    gallery.querySelector('.watch-gallery__status').textContent = `${angleNames[index]} · ${index + 1} / 3`;
  }
  gallery.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => show(index + Number(button.dataset.step)), options));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }, options);
  let start = null;
  gallery.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && !event.target.closest('button')) start = { x: event.clientX, y: event.clientY };
  }, options);
  gallery.addEventListener('pointerup', event => {
    if (!start) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    start = null;
  }, options);
  gallery.addEventListener('pointercancel', () => { start = null; }, options);
  return () => listeners.abort();
}
