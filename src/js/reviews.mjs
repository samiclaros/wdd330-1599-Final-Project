const url =
  "https://api.sheety.co/a51adcbe61dc1c7f9a1674f10b243b61/1599AccesoriosCatalogo/reviews";

export async function getReviews() {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  return data.reviews || [];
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
