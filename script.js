const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = open ? "×" : "☰";
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

document.addEventListener("click", (event) => {
  if (!navLinks.classList.contains("open") || menuToggle.contains(event.target)) return;
  if (!navLinks.contains(event.target) || event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.querySelector(".nav").classList.add("menu-ready");

const projects = document.getElementById("project-list");
const controls = document.querySelector(".project-controls");
const [previous, next] = controls.querySelectorAll("button");

function updateProjectControls() {
  const end = projects.scrollWidth - projects.clientWidth;
  controls.hidden = end <= 1;
  previous.disabled = projects.scrollLeft <= 1;
  next.disabled = projects.scrollLeft >= end - 1;
}

function moveProject(direction) {
  const [first, second] = projects.children;
  if (!second) return;
  const step = second.offsetLeft - first.offsetLeft;
  projects.scrollBy({ left: direction * step });
}

previous.addEventListener("click", () => moveProject(-1));
next.addEventListener("click", () => moveProject(1));
projects.addEventListener("scroll", updateProjectControls);
new ResizeObserver(updateProjectControls).observe(projects);
updateProjectControls();

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    }
  });

  document.querySelectorAll(".reveal").forEach((item) => {
    observer.observe(item);
    item.classList.add("reveal-pending");
  });
}
