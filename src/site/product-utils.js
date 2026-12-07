export function findProductById(products, id) {
  return products.find((product) => product.id === id);
}

export function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

export function calculateTotalPrice(products) {
  return products.reduce((sum, product) => sum + product.price, 0);
}
