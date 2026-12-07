const url =
  "https://api.sheety.co/82c58654d3192bcd91942197eab58ae8/1599AccesoriosCatalogo/productos";
const CACHE_KEY = "1599_products_cache";

export async function getProducts() {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  const products = data.productos || [];

  sessionStorage.setItem(CACHE_KEY, JSON.stringify(products));
  return products;
}

export async function getTopProducts(limit = 3) {
  const products = await getProducts();
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.ventas || 0) - Number(a.ventas || 0),
  );
  return sortedProducts.slice(0, limit);
}
