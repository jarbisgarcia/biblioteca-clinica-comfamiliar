const categories = [
  {id:"Respuesta clínica",title:"Códigos de respuesta institucional",description:"Acceso organizado a códigos, criterios de activación y recursos para la respuesta clínica.",icon:"✚",href:"#",status:"Catálogo por completar"},
  {id:"Guías de práctica clínica",title:"Guías de práctica clínica",description:"Recomendaciones clínicas, población objetivo, fuerza y certeza de la evidencia.",icon:"▤",href:"#",status:"Catálogo por completar"},
  {id:"Protocolos institucionales",title:"Protocolos institucionales",description:"Documentos para orientar procesos, procedimientos y prácticas asistenciales.",icon:"☷",href:"#",status:"Catálogo por completar"},
  {id:"Rutas de atención",title:"Rutas de atención",description:"Recorridos asistenciales, puntos de transición y responsabilidades del equipo.",icon:"⇢",href:"#",status:"Catálogo por completar"},
  {id:"Algoritmos clínicos",title:"Algoritmos clínicos",description:"Secuencias visuales de evaluación y actuación con sus fuentes y limitaciones.",icon:"⌘",href:"#",status:"Catálogo por completar"},
  {id:"Herramientas clínicas",title:"Herramientas para la práctica clínica",description:"Escalas, listas de chequeo y calculadoras con validación y referencias.",icon:"☑",href:"#",status:"Catálogo por completar"},
  {id:"Educación clínica",title:"Aula clínica y aprendizaje",description:"Casos simulados, microcontenidos y actividades de evaluación formativa.",icon:"✳",href:"#caso-demo",status:"Actividad demostrativa disponible"},
  {id:"Actualizaciones",title:"Actualizaciones y novedades",description:"Nuevas versiones, alertas y publicaciones relevantes para la práctica clínica.",icon:"↗",href:"#",status:"Catálogo por completar"}
];

const grid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("globalSearch");
const emptyState = document.getElementById("emptyState");
const count = document.getElementById("resourceCount");
let activeFilter = "Todos";

function renderCards() {
  const term = searchInput.value.trim().toLocaleLowerCase("es");
  const filtered = categories.filter(item => {
    const matchesFilter = activeFilter === "Todos" || item.id === activeFilter;
    const haystack = `${item.title} ${item.description} ${item.id}`.toLocaleLowerCase("es");
    return matchesFilter && haystack.includes(term);
  });
  grid.innerHTML = filtered.map(item => `
    <article class="resource-card">
      <span class="card-icon" aria-hidden="true">${item.icon}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <a class="card-link" href="${item.href}">Explorar categoría <span>→</span></a>
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "área" : "áreas"} visibles`;
}

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
    renderCards();
  });
});
document.querySelectorAll("[data-filter-shortcut]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.filterShortcut;
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === activeFilter));
    renderCards();
  });
});
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  activeFilter = "Todos";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "Todos"));
  renderCards();
  document.getElementById("explorar").scrollIntoView({behavior:"smooth"});
});
searchInput.addEventListener("input", renderCards);
document.getElementById("clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "Todos";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "Todos"));
  renderCards();
});
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("#quizOptions button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#quizOptions button").forEach(option => {
      option.disabled = true;
      if (option.dataset.correct === "true") option.classList.add("correct");
    });
    const feedback = document.getElementById("quizFeedback");
    if (button.dataset.correct === "true") {
      feedback.textContent = "¡Correcto! Antes de usar un recurso clínico es esencial confirmar su alcance y versión.";
      feedback.style.color = "#21866f";
    } else {
      button.classList.add("incorrect");
      feedback.textContent = "Revisa el alcance, la población y la versión antes de aplicar un recurso clínico.";
      feedback.style.color = "#b65e4e";
    }
  });
});
renderCards();
