import { getParam } from "./utils.mjs";
import { loadHeaderFooter } from "./headerFooter.mjs";
import { getProducts } from "./productsApi.mjs";

export function productDetailTemplate(product) {
  const name = product.Nombre || product.nombre || "Producto 1599";
  const category = product.Categoria || product.categoria || "";
  const price = Number(product.Precio_BOB || product.precioBob || 0).toFixed(2);
  const image = product.Imagen || product.imagen || "/images/1599logo.webp";
  const description = product.Descripcion || product.descripcion || "";

  return `
    <article class="product-detail-card">
      <img src="${image}" alt="${name}" width="800" height="800" />
      <p>${category}</p>
      <h1>${name}</h1>
      <p>Bs. ${price}</p>
      <p>${description}</p>
      <button type="button" id="addToCart" class="ctaButton">Agregar al carrito</button>
    </article>
  `;
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("1599Accesorios", JSON.stringify(cart));
}

async function initProductDetail() {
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

  container.innerHTML = productDetailTemplate(product);

  const btn = document.querySelector("#addToCart");
  if (btn) {
    btn.addEventListener("click", () => addToCart(product));
  }
}

loadHeaderFooter();
initProductDetail();
