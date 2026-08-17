# Portfolio — Gaspar Albisetti

Sitio multi-page en HTML/CSS/JS puro (sin frameworks, sin build tools).

## Estructura

```
portfolio-gaspar-albisetti/
├── index.html          → Home
├── proyectos.html       → Grilla de proyectos
├── sobre-mi.html        → Bio, skills, educación, experiencia
├── contacto.html        → Datos de contacto + formulario
├── css/
│   ├── variables.css    → colores, fuentes, spacing (tocá esto para cambiar el theme)
│   ├── reset.css
│   ├── main.css         → header, footer, botones, tarjetas de proyecto (compartido)
│   ├── home.css
│   ├── proyectos.css
│   ├── sobre-mi.css
│   └── contacto.css
└── js/
    ├── data/projects.js          → ÚNICA fuente de verdad de los proyectos
    ├── components/project-card.js → arma el HTML de una tarjeta
    ├── home.js        → renderiza los proyectos destacados en Home
    ├── proyectos.js    → renderiza la grilla completa
    ├── contacto.js     → maneja el submit del form (mailto por ahora)
    └── main.js         → menú mobile, link activo, animación scroll
```

## Cómo correrlo en VS Code

`home.js` y `proyectos.js` usan **ES Modules** (`import`/`export`), y los navegadores
bloquean los módulos si abrís el HTML directo con doble click (protocolo `file://`).

Necesitás servirlo por `http://`. La forma más simple:

1. Instalá la extensión **Live Server** (Ritwick Dey) en VS Code.
2. Click derecho sobre `index.html` → **"Open with Live Server"**.
3. Se abre en `http://127.0.0.1:5500` y ahí sí anda todo.

## Cosas que te faltan completar

Busqué `TU-USUARIO` y `#` en los links de GitHub — ya reemplazados con tu usuario (g4spa):

- Los links `code: "#"` y `demo: "#"` en `js/data/projects.js`, una vez que subas
  cada proyecto a un repo (o tengas el link de Netlify de "Viaje al Norte").

## Cómo agregar un proyecto nuevo

Sumá un objeto al array en `js/data/projects.js`. Se renderiza solo, no tenés que
tocar el HTML:

```js
{
  id: "nombre-unico",
  title: "Título del proyecto",
  location: "Contexto (personal / grupal / académico)",
  description: "Qué hace y qué tecnologías usaste.",
  stack: ["Tech1", "Tech2"],
  links: { code: "https://github.com/...", demo: null },
  featured: true, // true = aparece también en Home
}
```

## Próximos pasos (fase 2)

- [ ] Reemplazar placeholders de GitHub
- [ ] Cargar screenshots reales de cada proyecto en `assets/img/`
- [ ] Deploy en Netlify o GitHub Pages
- [ ] (Opcional) conectar el form de contacto a un servicio real (EmailJS / Formspree)
