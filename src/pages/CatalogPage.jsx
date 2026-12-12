import { useEffect, useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { products } from '../data/products.js';
import { getPreparedProducts } from '../utils/productUtils.js';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);

    if (!savedCount) {
      return 0;
    }

    return Number(savedCount) || 0;
  });

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
  }, [addedCount]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
  }

  return (
    <main className="site-main" id="main" tabIndex="-1">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a className="breadcrumbs__link" href="index.html">Главная</a>
        <span className="breadcrumbs__current" aria-current="page">Каталог</span>
      </nav>

      <section className="section">
        <h1 className="section__title">Коллекция часов</h1>
      </section>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
        visibleCount={visibleProducts.length}
        addedCount={addedCount}
      >
        <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      </CatalogControls>
    </main>
  );
}
