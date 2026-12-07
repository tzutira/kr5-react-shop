import ProductList from './ProductList.jsx';
import { products as catalog } from '../data/products.js';
import { calculateTotalPrice, formatPrice } from '../site/product-utils.js';

const catalogSummary = [
  `Всего товаров: ${catalog.length}`,
  `Товаров в наличии: ${catalog.filter((product) => product.isAvailable).length}`,
  `Средняя цена: ${formatPrice(Math.round(calculateTotalPrice(catalog) / catalog.length))}`,
  `Моделей Rolex: ${catalog.filter((product) => product.title.startsWith('Rolex')).length}`,
].join('\n');

export default function Home({ products }) {
  return (
    <main className="site-main" id="main" tabIndex="-1">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="hero__eyebrow">
            NOIR / Винтажные часы
          </p>

          <h1 className="hero__title" id="hero-title">
            Time<br />
            makes perfect.
          </h1>

          <p className="hero__description">
            Винтажные часы, выразительные детали
            и эстетика вне времени.
          </p>

          <a className="button button--primary hero__button" href="catalog.html">
            Открыть коллекцию
          </a>
        </div>

        <picture className="hero__media">
          <source media="(min-width: 900px)" srcSet="images/noir-hero-1600.webp 1600w, images/noir-hero-960.webp 960w"
            sizes="(min-width: 1280px) 650px, 55vw" />
          <img className="hero__image" src="images/noir-hero-960.webp"
            srcSet="images/noir-hero-640.webp 640w, images/noir-hero-960.webp 960w" sizes="calc(100vw - 32px)"
            alt="Серебристые часы NOIR на боку: рельефный корпус и заводная головка в студийном свете" width="1536"
            height="1024" fetchPriority="high" />
        </picture>
      </section>

      <h2 className="section advantages-title">Преимущества</h2>
      <ul className="advantages" id="advantages">
        <li className="advantages__item">
          <div className="advantages__content">
            <h3 className="advantages__title">Винтажные часы</h3>
            <p className="advantages__description">Выразительные модели с характером и эстетикой вне времени.</p>
          </div><img className="advantages__image" src="images/benefit-watch.png" alt="" width="1254" height="1254"
            loading="lazy" />
        </li>
        <li className="advantages__item">
          <div className="advantages__content">
            <h3 className="advantages__title">Простой заказ</h3>
            <p className="advantages__description">Выберите часы и оставьте заявку в короткой форме.</p>
          </div><img className="advantages__image" src="images/benefit-cart.png" alt="" width="1254" height="1254"
            loading="lazy" />
        </li>
        <li className="advantages__item">
          <div className="advantages__content">
            <h3 className="advantages__title">Поможем выбрать</h3>
            <p className="advantages__description">Обсудим детали и подберём модель под ваш стиль.</p>
          </div><img className="advantages__image" src="images/benefit-chat.png" alt="" width="1254" height="1254"
            loading="lazy" />
        </li>
      </ul>

      <section className="section" id="popular">
        <h2 className="section__title">Избранные модели</h2>
        <p id="cart-message" role="status"></p>
        <ProductList products={products} featured />
      </section>

      <section className="section" id="contacts">
        <h2 className="section__title">Обратная связь</h2>
        <p className="section__description">Нажмите кнопку, чтобы открыть форму заявки или задать вопрос.</p>
        <button className="button button--primary" type="button" id="open-order-dialog">
          Открыть форму заявки
        </button>
      </section>

      <section className="section" id="delivery">
        <h2 className="section__title">Доставка и возврат</h2>
        <div className="info-grid">
          <article className="info-block">
            <h3>Доставка</h3>
            <p>В заявке укажи город и способ получения. Стоимость и сроки согласуются до подтверждения заказа.</p>
          </article>
          <article className="info-block">
            <h3>Помощь с выбором</h3>
            <p>
              Укажи интересующую модель и вопросы о часах
              в комментарии к заявке.
            </p>
          </article>
          <article className="info-block">
            <h3>Обмен и возврат</h3>
            <p>Для обсуждения обмена или возврата обратись через форму обратной связи и укажи товар.</p>
          </article>
        </div>
      </section>

      <section className="section js-check" aria-labelledby="js-check-title">
        <h2 className="section__title" id="js-check-title">Проверка JavaScript</h2>
        <p className="js-message">Массив товаров и React-компоненты подключены.</p>
        <pre className="product-output">{catalogSummary}</pre>
      </section>
    </main>
  );
}
