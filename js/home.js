// js/home.js
import { projects } from "./data/projects.js";
import { createProjectCard } from "./components/project-card.js";

const grid = document.getElementById("featured-grid");

if (grid) {
  const featured = projects.filter((p) => p.featured);
  grid.innerHTML = featured.map((p) => createProjectCard(p)).join("");
}
