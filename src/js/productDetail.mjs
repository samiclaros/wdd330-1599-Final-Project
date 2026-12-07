import { getParam } from "./utils.mjs";
import { loadHeaderFooter, updateCartBadge } from "./headerFooter.mjs";
import { getProducts } from "./productsApi.mjs";
import { addToCart } from "./cart.mjs";
import { convertBobToUsd } from "./currencyApi.mjs";

export function productDetailTemplate(product, usdPrice = null) {
  const name = product.Nombre || product.nombre || "Producto 1599";
  const category = product.Categoria || product.categoria || "";
  const rawPrice = Number(product.Precio_BOB || product.precioBob || 0);
  const price = rawPrice.toFixed(2);
  const usdText =
    usdPrice !== null && Number.isFinite(Number(usdPrice))
      ? ` <span class="priceUsd">($ ${Number(usdPrice).toFixed(2)} USD)</span>`
      : "";
  const stockValue = Number(
    product.Stock ??
      product.stock ??
      product.Cantidad ??
      product.cantidad ??
      product.Disponible ??
      product.disponible ??
      0,
  );
  const stockText =
    stockValue > 0 ? `Items disponibles: ${stockValue}` : "Agotado";
  const image = product.Imagen || product.imagen || "/images/1599logo.webp";
  const description = product.Descripcion || product.descripcion || "";

  return `
    <article class="product-detail-card">
      <img src="${image}" alt="${name}" width="800" height="800" />
      <p>${category}</p>
      <h1>${name}</h1>
      <p>Bs. ${price}${usdText}</p>
      <p class="stockInfo">${stockText}</p>
      <p>${description}</p>
      <button type="button" id="addToCart" class="ctaButton" ${stockValue <= 0 ? "disabled" : ""}>
        ${stockValue <= 0 ? "Sin stock" : "Agregar al carrito"}
      </button>
    </article>
  `;
}

async function initProductDetail() {
  await loadHeaderFooter();

  const container = document.querySelector("#productDetailed");
  if (!container) return;

  const id = getParam("id");
  const products = await getProducts();
  const product = products.find(
    (item) => String(item.ID || item.id) === String(id),
  );

  if (!product) {
    container.innerHTML = "<p>Producto no encontrado.</p>";
    return;
  }

  const rawPrice = Number(product.Precio_BOB || product.precioBob || 0);
  const usdPrice = await convertBobToUsd(rawPrice);

  container.innerHTML = productDetailTemplate(product, usdPrice);

  const btn = document.querySelector("#addToCart");
  if (btn) {
    btn.addEventListener("click", () => {
      console.log("clic agregar");
      addToCart(product);
      updateCartBadge(true);
    });
  }
}

initProductDetail();
