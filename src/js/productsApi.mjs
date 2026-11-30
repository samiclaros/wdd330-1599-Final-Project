const url =
  "https://api.sheety.co/a51adcbe61dc1c7f9a1674f10b243b61/1599AccesoriosCatalogo/productos";

export async function getProducts() {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  return data.productos || [];
}

export async function getTopProducts(limit = 3) {
  const products = await getProducts();
  const sortedProducts = [...products].sort(
    (a, b) => Number(b.ventas || 0) - Number(a.ventas || 0),
  );
  return sortedProducts.slice(0, limit);
}
