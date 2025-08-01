import { showModal, hideModal } from "./modal.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("miFormulario").addEventListener("submit", (event) => {
    event.preventDefault();
    showModal();
  });

  document.getElementById("close-modal").addEventListener("click", () => {
    hideModal();
  });
});
