const url =
  "https://api.sheety.co/82c58654d3192bcd91942197eab58ae8/1599AccesoriosCatalogo/review";
const CACHE_KEY = "1599_reviews_cache";

export async function getReviews() {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  const reviews = data.review || [];

  sessionStorage.setItem(CACHE_KEY, JSON.stringify(reviews));
  return reviews;
}

export async function createReview(reviewData) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      review: reviewData,
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  // Limpia la caché para que la nueva reseña aparezca al recargar
  sessionStorage.removeItem(CACHE_KEY);

  return response.json();
}

function reviewTemplate(review) {
  return `
    <article class="review-card">
      <p class="review-experience">Experiencia: ${review.experiencia}</p>
      <p class="review-comment">"${review.comentario || ""}"</p>
      <h3 class="review-author">${review.nombre}</h3>
    </article>
  `;
}

export async function renderReviews() {
  const container = document.querySelector("#reviews");
  if (!container) return;

  try {
    const reviews = await getReviews();
    container.innerHTML = reviews.map(reviewTemplate).join("");
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>No se pudieron cargar las reseñas.</p>";
  }
}
