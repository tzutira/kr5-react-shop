import { formatPrice } from '../site/product-utils.js';
import WatchGallery from './WatchGallery.jsx';

export default function ProductCard({ product, featured, onAddToCart }) {
  const { id, title, image, isAvailable, description, price } = product;
  const formattedPrice = featured ? `${price.toLocaleString('ru-RU')} ₽` : formatPrice(price);
  const addButtonLabel = featured ? 'В корзину' : 'Добавить';

  return (
    <article className="product-card" data-product-id={id}>
      {image && <WatchGallery id={id} title={title} image={image} />}
      <h3 className="product-card__title"><a href={`product.html?product=${id}`}>{title}</a></h3>
      <p className="product-card__description">{description}</p>
      <p className="product-card__price">{formattedPrice}</p>
      {!featured && <p className="product-card__status">{isAvailable ? 'В наличии' : 'Нет в наличии'}</p>}
      <div className="product-card__actions">
        <button className="button button--primary product-card__button" type="button" data-action="add-to-cart"
          data-product-id={id} disabled={!isAvailable} onClick={() => onAddToCart?.(product)}>
          {isAvailable ? addButtonLabel : 'Недоступно'}
        </button>
      </div>
    </article>
  );
}
