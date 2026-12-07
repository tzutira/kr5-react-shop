import './App.css';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import OrderDialog from './components/OrderDialog.jsx';
import CatalogPage from './pages/CatalogPage.jsx';

export default function App({ page, products }) {
  const isCatalog = page === 'catalog';

  return (
    <>
      <a className="skip-link" href="#main">Перейти к основному содержимому</a>
      <Header page={page} />
      {isCatalog ? <CatalogPage /> : <Home products={products} />}
      <footer className="site-footer">
        <div className="site-footer__inner">
          <p className="site-footer__text">© 2026 NOIR · Учебный магазин винтажных часов</p>
          <a href="index.html#delivery">Доставка и возврат</a><a href="contacts.html">Связаться с нами</a>
        </div>
      </footer>
      <a className="back-to-top" href="#top" aria-label="Наверх">↑</a>
      {!isCatalog && <OrderDialog />}
    </>
  );
}
