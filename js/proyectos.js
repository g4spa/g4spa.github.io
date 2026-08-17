// js/proyectos.js
import { projects } from "./data/projects.js";
import { createProjectCard } from "./components/project-card.js";

const grid = document.getElementById("projects-grid");

if (grid) {
  grid.innerHTML = projects
    .map((p, i) => {
      const index = String(i + 1).padStart(2, "0");
      return createProjectCard(p, { index });
    })
    .join("");
}
