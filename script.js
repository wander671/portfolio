function abrirModal(arquivo) {
  const modal = document.getElementById("modal-certificado");
  const img = document.getElementById("modal-img");
  if (!modal || !img) return;

  img.src = encodeURI(arquivo);
  modal.classList.add("active");
  modal.style.display = "flex";
}

function fecharModal(event) {
  const modal = document.getElementById("modal-certificado");
  const img = document.getElementById("modal-img");
  if (!modal) return;

  const clicouFora = event.target === modal;
  const clicouFechar = event.target.closest(".modal__close");
  if (!clicouFora && !clicouFechar) return;

  modal.classList.remove("active");
  modal.style.display = "none";
  if (img) img.src = "";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const modal = document.getElementById("modal-certificado");
    const img = document.getElementById("modal-img");
    if (modal) {
      modal.classList.remove("active");
      modal.style.display = "none";
    }
    if (img) img.src = "";
  }
});