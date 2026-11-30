import { loadHeaderFooter } from "./headerFooter.mjs";
import { getTopProducts } from "./productsApi.mjs";
import { productCardTemplate } from "./catalog.mjs";
import { renderReviews } from "./reviews.mjs";

loadHeaderFooter();

export async function renderTopProducts() {
  const container = document.querySelector("#topProducts");
  if (!container) return;

  try {
    const topProducts = await getTopProducts(3);
    container.innerHTML = topProducts.map(productCardTemplate).join("");
  } catch (error) {
    console.error(error);
    container.innerHTML =
      "<p>No se pudieron cargar los productos más vendidos.</p>";
  }
}

renderTopProducts();
renderReviews();
