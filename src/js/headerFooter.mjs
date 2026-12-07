const cartKey = "1599Accesorios";

export function renderWithTemplate(template, parentElement, data, callback) {
  if (!parentElement) {
    return;
  }
  parentElement.innerHTML = template;
  if (callback) {
    callback(data);
  }
}

export async function loadTemplate(path) {
  const response = await fetch(path);
  const template = await response.text();
  return template;
}

function setupMenuButton() {
  const hamButton = document.querySelector("#menu");
  const navigation = document.querySelector(".navigation");

  if (!hamButton || !navigation) return;
  hamButton.addEventListener("click", (e) => {
    e.preventDefault();
    navigation.classList.toggle("open");
    hamButton.classList.toggle("open");
  });
}

export function updateCartBadge(animate = false) {
  let total = 0;
  try {
    const raw = JSON.parse(localStorage.getItem(cartKey)) || [];
    total = raw.reduce(
      (sum, item) =>
        sum + Number(item.qty ?? item.quantity ?? item.cantidad ?? 1),
      0,
    );
  } catch {
    total = 0;
  }

  const badge =
    document.querySelector(".cartCount") ||
    document.querySelector("#cart-count") ||
    document.querySelector(".cart-count") ||
    document.querySelector(".cart-badge") ||
    document.querySelector("[data-cart-count]");

  if (!badge) return;

  badge.textContent = total;

  if (animate) {
    badge.classList.remove("cart-badge-bounce");
    void badge.offsetWidth;
    badge.classList.add("cart-badge-bounce");
  }
}

export async function loadHeaderFooter() {
  const headerContainer = document.getElementById("main-header");
  const headerTemplate = await loadTemplate("/partials/header.html");
  renderWithTemplate(headerTemplate, headerContainer, null, setupMenuButton);
  updateCartBadge(false);

  const footerContainer = document.getElementById("main-footer");
  const footerTemplate = await loadTemplate("/partials/footer.html");
  renderWithTemplate(footerTemplate, footerContainer);
}
