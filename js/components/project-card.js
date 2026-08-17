// js/components/project-card.js
// Una sola función responsable de convertir un objeto "project" en HTML.
// La usan tanto home.js (destacados) como proyectos.js (grilla completa).

export function createProjectCard(project, { index = null } = {}) {
  const tags = project.stack
    .map((tech) => `<span class="pill">${tech}</span>`)
    .join("");

  const codeLink = project.links.code
    ? `<a href="${project.links.code}" target="_blank" rel="noopener">Ver código →</a>`
    : "";

  const demoLink = project.links.demo
    ? `<a href="${project.links.demo}" target="_blank" rel="noopener">Ver demo →</a>`
    : "";

  const indexTag = index
    ? `<span class="project-card__index">${index}</span>`
    : "";

  return `
    <article class="project-card ${index ? "project-card--full" : ""} reveal">
      ${indexTag}
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-card__tags">${tags}</div>
      <div class="project-card__links">${codeLink}${demoLink}</div>
    </article>
  `;
}
