import { loadHeaderFooter } from "./headerFooter.mjs";
import { createReview } from "./reviews.mjs";

loadHeaderFooter();

const form = document.querySelector("#reviewForm");
const statusMessage = document.querySelector("#reviewStatus");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const reviewData = {
      nombre: formData.get("nombre"),
      correo: formData.get("correo"),
      experiencia: formData.get("experiencia"),
      comentario: formData.get("comentario"),
    };

    try {
      statusMessage.textContent = "Enviando reseña...";
      await createReview(reviewData);
      form.reset();
      statusMessage.textContent = "¡Gracias por tu reseña!";
    } catch (error) {
      console.error(error);
      statusMessage.textContent =
        "No se pudo enviar la reseña. Intenta de nuevo.";
    }
  });
}
