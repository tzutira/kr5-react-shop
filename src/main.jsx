import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { products } from './data/products.js';
import { initializeCart } from './site/cart.js';
import { initializeCatalog } from './site/catalog.js';
import { initializeSite } from './site/site.js';

const container = document.getElementById('root');
const { page } = container.dataset;
const root = createRoot(container);

function renderProducts(visibleProducts) {
  root.render(
    <StrictMode>
      <App page={page} products={visibleProducts} />
    </StrictMode>,
  );
}

// События КР4 подключаются после первого вывода разметки React.
const initialProducts = page === 'catalog' ? products : products.slice(0, 6);
flushSync(() => renderProducts(initialProducts));
initializeSite();
initializeCart();
if (page === 'catalog') {
  initializeCatalog(products, renderProducts);
}
