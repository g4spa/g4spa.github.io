// js/data/projects.js
// Fuente de verdad de los proyectos. Para agregar uno nuevo, sumá un objeto acá
// y se va a renderizar solo en index.html y proyectos.html.

export const projects = [
  {
    id: "optimizador-rutas",
    title: "Optimizador de rutas de entrega",
    location: "Mar del Plata",
    description:
      "Herramienta en Python + Streamlit para calcular rutas óptimas de reparto sobre calles reales. Geocodificación con Nominatim, distancias reales vía OSRM y visualización en mapas con Folium. Resuelve el orden de entregas con una heurística de vecino más cercano (TSP).",
    stack: ["Python", "Streamlit", "OSRM", "Folium", "Nominatim"],
    links: {
      code: "#", // reemplazar por el link real del repo
      demo: null,
    },
    featured: true,
  },
  {
    id: "viaje-al-norte",
    title: "Viaje al Norte Argentino",
    location: "Web app",
    description:
      "Aplicación de planificación de viajes en HTML/CSS/JS con arquitectura modular (separación de responsabilidades entre datos, render y lógica). Desplegada en Netlify, con clima en tiempo real vía Open-Meteo y generación automática de links a rutas de Google Maps.",
    stack: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API", "Netlify"],
    links: {
      code: "#",
      demo: "#", // reemplazar por el link de Netlify
    },
    featured: true,
  },
  {
    id: "movilidad-urbana-grafos",
    title: "Análisis de movilidad urbana con teoría de grafos",
    location: "Trabajo académico",
    description:
      "Modelado de direcciones reales de Mar del Plata como un grafo dirigido y ponderado. Construcción de matrices de adyacencia e incidencia, y análisis de circuitos eulerianos y hamiltonianos sobre el grafo resultante.",
    stack: ["Teoría de grafos", "Matrices", "Python"],
    links: {
      code: "#",
      demo: null,
    },
    featured: true,
  },
  {
    id: "catalogo-peliculas-c",
    title: "Catálogo de películas en C",
    location: "Proyecto grupal",
    description:
      "Aplicación de consola tipo Netflix con acceso por roles, búsqueda y ordenamiento. Manejo de memoria dinámica con realloc, persistencia en archivos binarios (fread/fwrite/fseek) y organización de datos con structs.",
    stack: ["C", "Memoria dinámica", "Archivos binarios", "Structs"],
    links: {
      code: "#",
      demo: null,
    },
    featured: false,
  },
];
