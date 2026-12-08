import { loadHeaderFooter } from "./headerFooter.mjs";

const cartKey = "1599Accesorios";
const whatsappNumber = "59170350325";

loadHeaderFooter();

function parseNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const cleaned = String(value ?? "0").replace(/[^0-9.-]+/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(cartKey)) || [];
    return raw.map((item) => {
      const price = parseNumber(
        item.precioBob ??
          item.Precio_BOB ??
          item.precio_bob ??
          item.precio ??
          item.price ??
          0,
      );
      const qty = Math.max(
        1,
        parseNumber(item.qty ?? item.quantity ?? item.cantidad ?? 1),
      );

      return {
        id: item.id ?? item.ID,
        name: item.nombre ?? item.Nombre ?? item.name ?? "Item",
        color: item.color ?? item.Colores ?? "Único",
        price,
        qty,
        lineTotal: price * qty,
        image:
          item.imagen ?? item.Imagen ?? item.image ?? "/images/1599logo.webp",
      };
    });
  } catch {
    return [];
  }
}

export function updateCartBadge(animate = false) {
  const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
  const badge =
    document.querySelector("#cart-count") ||
    document.querySelector(".cart-count") ||
    document.querySelector(".cart-badge") ||
    document.querySelector("[data-cart-count]") ||
    document.querySelector(".site-header span");

  if (!badge) return;

  badge.textContent = totalItems;

  if (animate) {
    badge.classList.remove("cart-badge-bounce");
    void badge.offsetWidth;
    badge.classList.add("cart-badge-bounce");
  }
}

export function addToCart(product) {
  const cart = getCart();
  const productId = String(product.id ?? product.ID);
  const productColor = product.color ?? product.Colores ?? "Único";
  const addedQty = Math.max(
    1,
    parseNumber(product.qty ?? product.quantity ?? product.cantidad ?? 1),
  );

  const index = cart.findIndex(
    (item) =>
      String(item.id) === productId &&
      String(item.color) === String(productColor),
  );

  if (index !== -1) {
    cart[index].qty += addedQty;
  } else {
    cart.push({
      ...product,
      id: product.id ?? product.ID,
      color: productColor,
      qty: addedQty,
    });
  }

  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartBadge(true);
}

function cartItemTemplate(item) {
  return `
    <li class="cart-row" data-id="${item.id}">
      <div class="cart-product-col">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />

        <div class="cart-product-info">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-color">${item.color}</span>

          <button type="button" class="cart-remove-btn" data-action="remove" data-id="${item.id}">
            Remove
          </button>
        </div>
      </div>

      <div class="cart-box" aria-label="Quantity">
        <button type="button" class="qty-step" data-action="decrease" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
        <span class="qty-value">${item.qty}</span>
        <button type="button" class="qty-step" data-action="increase" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
      </div>

      <div class="cart-box cart-box-readonly" aria-label="Price">
        <span>Bs. ${item.price.toFixed(2)}</span>
      </div>

      <div class="cart-box cart-box-readonly" aria-label="Total">
        <span>Bs. ${item.lineTotal.toFixed(2)}</span>
      </div>
    </li>
  `;
}

export function renderCartContents() {
  const cart = getCart();
  const listEl = document.querySelector("#cart-list");
  const sectionEl = document.querySelector("#cart-section");
  const emptyEl = document.querySelector("#cart-empty");
  const shippingSelect = document.querySelector("#shipping-select");

  if (!listEl) return;

  const totalUnits = cart.reduce((sum, item) => sum + item.qty, 0);
  const itemsSubtotal = cart.reduce((sum, item) => sum + item.lineTotal, 0);
  const shippingCost = Number(shippingSelect?.value || 0);
  const finalTotal = itemsSubtotal + shippingCost;

  document.querySelector("#cart-items-count").textContent =
    `${totalUnits} ${totalUnits === 1 ? "Item" : "Items"}`;
  document.querySelector("#summary-items-total").textContent =
    `Bs. ${itemsSubtotal.toFixed(2)}`;
  document.querySelector("#summary-total-cost").textContent =
    `Bs. ${finalTotal.toFixed(2)}`;

  updateCartBadge(false);

  if (!cart.length) {
    if (sectionEl) sectionEl.hidden = true;
    emptyEl?.removeAttribute("hidden");
    return;
  }

  emptyEl?.setAttribute("hidden", "");
  if (sectionEl) sectionEl.hidden = false;
  listEl.innerHTML = cart.map(cartItemTemplate).join("");
}

function handleCartItemClick(event) {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const cart = getCart();
  const index = cart.findIndex(
    (item) => String(item.id) === String(btn.dataset.id),
  );
  if (index === -1) return;

  const action = btn.dataset.action;
  if (action === "increase") {
    cart[index].qty += 1;
  } else if (action === "decrease") {
    if (cart[index].qty > 1) {
      cart[index].qty -= 1;
    } else {
      cart.splice(index, 1);
    }
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  localStorage.setItem(cartKey, JSON.stringify(cart));
  renderCartContents();
}

function sendOrderToWhatsApp() {
  const cart = getCart();
  if (!cart.length) return;

  const shippingSelect = document.querySelector("#shipping-select");
  const shippingLabel =
    shippingSelect?.options[shippingSelect.selectedIndex]?.text || "";
  const total =
    cart.reduce((sum, item) => sum + item.lineTotal, 0) +
    Number(shippingSelect?.value || 0);

  const lines = cart.map(
    (item) =>
      `• ${item.qty}x ${item.name} (${item.color}) - Bs. ${item.lineTotal.toFixed(2)}`,
  );

  const message = [
    "Hola 1599 Accesorios, quiero hacer este pedido:",
    ...lines,
    `Envío: ${shippingLabel}`,
    `Total: Bs. ${total.toFixed(2)}`,
  ].join("\n");

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");

  localStorage.removeItem(cartKey);
  updateCartBadge(false);
  window.location.href = "/confirmation/index.html";
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge(false);

  if (document.querySelector("#cart-list")) {
    renderCartContents();
    document
      .querySelector("#cart-list")
      ?.addEventListener("click", handleCartItemClick);
    document
      .querySelector("#shipping-select")
      ?.addEventListener("change", renderCartContents);
    document
      .querySelector("#checkout-btn")
      ?.addEventListener("click", sendOrderToWhatsApp);
  }
});
