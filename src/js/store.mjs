import { getParam } from "./utils.mjs";
import { loadHeaderFooter } from "./headerFooter.mjs";
import { getProducts } from "./productsApi.mjs";

export function productCardTemplate(product) {
  const price = Number(product.precioBob ?? 0).toFixed(2);
  const sales = Number(product.ventas ?? 0);
  const image = product.imagen || "/images/1599logo.webp";
  const name = product.nombre || "Producto 1599";

  return `
    <article class="product-card">
      <a href="/product_pages/index.html?id=${product.id}">
        <img src="${image}" alt="${name}" width="800" height="800" loading="lazy">
        <h3>${name}</h3>
        <p>Bs. ${price}</p>
        <p>${sales} vendidos</p>
      </a>
    </article>
  `;
}

export function categoryCardTemplate(category) {
  return `
    <article class="category-card">
      <a href="/store/index.html?category=${encodeURIComponent(category.name)}">
        <img src="${category.image}" alt="${category.name}" width="800" height="800" loading="lazy">
        <h3>${category.name}</h3>
      </a>
    </article>
  `;
}

const CATEGORY_IMAGES = {
  Panuelos: "/images/panoletasCat.webp",
  Aros: "/images/arosCat.webp",
  Pulseras: "/images/pulseraCat.webp",
  /* Collares: "/images/cat-collares.webp", */ /* Lookin for the future item to sell in the page :) */
};

function getUniqueCategories(products) {
  const categories = [];
  const seenNames = [];

  products.forEach((product) => {
    const categoryName = product.categoria;
    if (!categoryName) return;

    if (!seenNames.includes(categoryName)) {
      seenNames.push(categoryName);
      const standardImage = CATEGORY_IMAGES[categoryName];
      categories.push({
        name: categoryName,
        image: standardImage || product.imagen || "/images/1599logo.webp",
      });
    }
  });

  return categories;
}

async function initStore() {
  const container = document.querySelector("#categories");
  const title = document.querySelector(".categoriesContainer h2");
  if (!container) return;

  const selectedCategory = getParam("category");
  const products = await getProducts();

  if (selectedCategory) {
    const filteredProducts = products.filter(
      (product) => product.categoria === selectedCategory,
    );

    if (title) title.textContent = selectedCategory;
    container.classList.remove("categories");
    container.classList.add("store-products");
    container.innerHTML = filteredProducts.map(productCardTemplate).join("");
  } else {
    const categories = getUniqueCategories(products);

    if (title) title.textContent = "Categorias";
    container.classList.remove("store-products");
    container.classList.add("categories");
    container.innerHTML = categories.map(categoryCardTemplate).join("");
  }
}

loadHeaderFooter();
initStore();
