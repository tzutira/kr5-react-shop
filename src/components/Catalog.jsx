import ProductList from './ProductList.jsx';

export default function Catalog({ products }) {
  return (
    <main className="site-main" id="main" tabIndex="-1">

      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a className="breadcrumbs__link" href="index.html">Главная</a>
        <span className="breadcrumbs__current" aria-current="page">Каталог</span>
      </nav>

      <section className="section">
        <h1 className="section__title">Коллекция часов</h1>
      </section>

      <section className="catalog-layout" aria-labelledby="catalog-products-title">
        <aside className="catalog-filters">
          <details className="filter-disclosure" open>
            <summary>Подобрать часы <span aria-hidden="true">＋</span></summary>
            <h2 className="catalog-filters__title">Фильтры</h2>
            <label htmlFor="catalog-search">Найти модель</label>
            <input className="catalog-filters__input" id="catalog-search" type="search"
              placeholder="Введите название товара" autoComplete="off" />

            <label htmlFor="category-filter">Категория</label>
            <select className="catalog-filters__input" id="category-filter">
              <option value="all">Все категории</option>
              <option value="Ручной завод">Ручной завод</option>
              <option value="Автоматический механизм">Автоматический механизм</option>
              <option value="Кварцевый механизм">Кварцевый механизм</option>
            </select>
          </details>
        </aside>

        <section className="catalog-layout__products">
          <h2 className="catalog-layout__title" id="catalog-products-title">Модели часов</h2>
          <div className="catalog-toolbar">
            <p className="catalog-count" aria-live="polite">Найдено товаров: {products.length}</p>
            <div>
              <label htmlFor="sort-select">Сортировка</label>
              <select className="catalog-filters__input" id="sort-select">
                <option value="default">По умолчанию</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="title-asc">По названию А-Я</option>
              </select>
            </div>
          </div>
          <p id="cart-message" role="status"></p>
          <ProductList products={products} />
        </section>
      </section>
    </main>
  );
}
