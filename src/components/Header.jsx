const links = [
  { page: 'home', href: 'index.html', label: 'Главная' },
  { page: 'catalog', href: 'catalog.html', label: 'Каталог' },
  { page: 'cart', href: 'cart.html', label: 'Корзина' },
  { page: 'order', href: 'order.html', label: 'Заявка' },
  { page: 'contacts', href: 'contacts.html', label: 'Контакты' },
];

export default function Header({ page }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="index.html" aria-label="NOIR — главная">NOIR</a>
        <button className="menu-toggle button button--secondary" type="button" aria-expanded="false"
          aria-controls="site-navigation" hidden>Меню <span aria-hidden="true">＋</span></button>
        <nav className="site-nav" id="site-navigation" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {links.map((link) => {
              const isCurrent = page === link.page;
              return (
                <li className="site-nav__item" key={link.page}>
                  <a className={isCurrent ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}
                    aria-current={isCurrent ? 'page' : undefined} href={link.href}>{link.label}</a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
