import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, featured = false, onAddToCart }) {
  if (products.length === 0) {
    return <p className="catalog-empty">По выбранным условиям товары не найдены.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} featured={featured} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
