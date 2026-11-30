export function productCardTemplate(product) {
  const price = Number(product.precioBOB ?? product.precio_BOB ?? 0).toFixed(2);
  const sales = Number(product.ventas ?? 0);
  const image = product.imagen || "/images/1599logo.webp";
  const name = product.nombre || "Producto 1599";

  return `
    <article class="product-card">
      <a href="/store/index.html?id=${product.id}">
        <img src="${image}" alt="${name}" width="800" height="800" loading="lazy">
        <h3>${name}</h3>
        <p>Bs. ${price}</p>
        <p>${sales} vendidos</p>
      </a>
    </article>
  `;
}
