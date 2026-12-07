import { initWatchGallery } from '../site/gallery.js';

export default function WatchGallery({ id, title, image }) {
  return (
    <div className="watch-gallery" ref={initWatchGallery} data-gallery={id} role="group"
      aria-roledescription="карусель" aria-label={`Ракурсы ${title}`}>
      <img className="product-card__image" src={image}
        srcSet={`${image.replace('-640.png', '-320.png')} 320w, ${image} 640w`}
        sizes="(min-width: 900px) 480px, calc(100vw - 64px)"
        alt={`${title} — вид спереди, студийная визуализация`} width="640" height="640" loading="lazy" />
      <div className="watch-gallery__controls">
        <button className="watch-gallery__arrow" type="button" data-step="-1" aria-label="Предыдущий ракурс">
          <svg className="watch-gallery__icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <span className="watch-gallery__status" aria-live="polite" aria-atomic="true">Спереди · 1 / 3</span>
        <button className="watch-gallery__arrow" type="button" data-step="1" aria-label="Следующий ракурс">
          <svg className="watch-gallery__icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
