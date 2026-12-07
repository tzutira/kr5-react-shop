function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => a.price - b.price);
  }
  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }
  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title));
  }
  return productsCopy;
}

export function initializeCatalog(products, renderProducts) {
  const search = document.getElementById('catalog-search');
  const category = document.getElementById('category-filter');
  const sort = document.getElementById('sort-select');
  const filterDetails = document.querySelector('.filter-disclosure');

  function updateCatalog() {
    const query = search.value.trim().toLowerCase();
    const filteredProducts = products.filter((product) =>
      product.title.toLowerCase().includes(query) &&
      (category.value === 'all' || product.category === category.value)
    );
    renderProducts(sortProducts(filteredProducts, sort.value));
  }

  search.addEventListener('input', updateCatalog);
  category.addEventListener('change', updateCatalog);
  sort.addEventListener('change', updateCatalog);
  filterDetails.open = matchMedia('(min-width: 1024px)').matches;
}
