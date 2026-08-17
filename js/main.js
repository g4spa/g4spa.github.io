// js/main.js
// Comportamiento compartido por TODAS las páginas: menú mobile,
// marcar el link activo del nav, y animación al hacer scroll.

function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav__links a");

  links.forEach((link) => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  // Cierra el menú al navegar (mejora la UX en mobile)
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("is-open"));
  });
}

function setupRevealOnScroll() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

// Los proyectos se inyectan de forma asíncrona (home.js / proyectos.js),
// así que re-corremos el observer un instante después para agarrar las
// tarjetas nuevas que todavía no existían en el DOM al cargar la página.
document.addEventListener("DOMContentLoaded", () => {
  setActiveNavLink();
  setupMobileNav();
  setupRevealOnScroll();
  setTimeout(setupRevealOnScroll, 150);
});
