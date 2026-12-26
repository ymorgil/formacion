document.addEventListener("DOMContentLoaded", function () {
  const STORAGE_KEY = "nav-expanded";

  // Crea el botón
  const btn = document.createElement("button");
  btn.id = "nav-toggle-btn";
  btn.className = "md-icon nav-toggle-btn";
  btn.title = "Expandir/colapsar todo el menú";
  btn.innerHTML = "⤢";

  // Lo insertamos en la cabecera, junto al buscador
  const header = document.querySelector(".md-header__inner");
  if (header) header.appendChild(btn);

  function setState(expanded) {
    document.querySelectorAll("input.md-nav__toggle").forEach((el) => {
      el.checked = expanded;
    });
    btn.classList.toggle("is-expanded", expanded);
    localStorage.setItem(STORAGE_KEY, expanded ? "1" : "0");
  }

  // Estado guardado; si es la primera visita (no hay nada guardado), el menú empieza desplegado
  function isExpanded() {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === null ? true : v === "1";
  }
  setState(isExpanded());

  btn.addEventListener("click", () => {
    const currentlyExpanded = isExpanded();
    setState(!currentlyExpanded);
  });
});