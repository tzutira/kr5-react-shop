export default function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  visibleCount,
  addedCount,
  children,
}) {
  return (
    <section className="catalog-layout" aria-labelledby="catalog-products-title">
      <aside className="catalog-filters">
        <details className="filter-disclosure" open={matchMedia('(min-width: 1024px)').matches}>
          <summary>Подобрать часы <span aria-hidden="true">＋</span></summary>
          <h2 className="catalog-filters__title">Фильтры</h2>
          <label htmlFor="catalog-search">Найти модель</label>
          <input
            className="catalog-filters__input"
            id="catalog-search"
            type="search"
            placeholder="Введите название товара"
            autoComplete="off"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />

          <label htmlFor="category-filter">Категория</label>
          <select
            className="catalog-filters__input"
            id="category-filter"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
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
          <div>
            <p className="catalog-count" aria-live="polite">Найдено товаров: <strong>{visibleCount}</strong></p>
            <p>Добавлено товаров: <strong>{addedCount}</strong></p>
          </div>
          <div>
            <label htmlFor="sort-select">Сортировка</label>
            <select
              className="catalog-filters__input"
              id="sort-select"
              value={sortType}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="default">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="title-asc">По названию А-Я</option>
            </select>
          </div>
        </div>
        <p id="cart-message" role="status"></p>
        {children}
      </section>
    </section>
  );
}
