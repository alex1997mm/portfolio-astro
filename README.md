# Alex Morales — Portfolio (Astro)

Portfolio personal de **Alex Morales**, DevOps Engineer, construido con [Astro 5](https://astro.build/).

Web original (single-file React) reimplementada como un proyecto Astro modular: componentes `.astro`, datos tipados en TypeScript, layouts reutilizables y assets estáticos.

## 🚀 Empezar

```sh
# Instalar dependencias
npm install

# Servidor de desarrollo en http://localhost:4321
npm run dev

# Build de producción a ./dist/
npm run build

# Previsualizar el build
npm run preview
```

## 📂 Estructura

```
/
├── public/
│   └── img/
│       └── alex.jpg              # Foto del hero
├── src/
│   ├── components/               # Componentes Astro (uno por sección)
│   │   ├── Nav.astro
│   │   ├── Marquee.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── TechStack.astro
│   │   ├── Projects.astro
│   │   ├── Certifications.astro
│   │   ├── Timeline.astro
│   │   ├── Blog.astro
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   ├── TweaksPanel.astro
│   │   └── Reveal.astro          # Fade-in al hacer scroll
│   ├── data/                     # Contenido tipado (TS)
│   │   ├── site.ts               # Info de contacto, nav links
│   │   ├── projects.ts
│   │   ├── services.ts
│   │   ├── certifications.ts
│   │   ├── timeline.ts
│   │   ├── tech.ts
│   │   └── blog.ts
│   ├── layouts/
│   │   └── Layout.astro          # Layout base + fonts + theme bootstrap
│   ├── pages/
│   │   └── index.astro           # Página principal
│   └── styles/
│       └── global.css            # Variables CSS + utilidades
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## 🎨 Personalización

### Cambiar el contenido

Toda la información del portfolio vive en archivos TS dentro de `src/data/`. Edita el archivo correspondiente y los componentes se actualizan automáticamente:

| Archivo | Contiene |
|---|---|
| `site.ts` | Nombre, email, LinkedIn, links del menú |
| `projects.ts` | Proyectos profesionales |
| `services.ts` | Lista de servicios |
| `certifications.ts` | Certificaciones (Anthropic, Cisco, TP-Link) |
| `timeline.ts` | Trayectoria profesional |
| `tech.ts` | Stack técnico + items del marquee |
| `blog.ts` | Posts del blog |

### Cambiar la paleta

Las variables CSS están en `src/styles/global.css`. Las más importantes:

```css
--bg, --bg2, --bg3       /* Fondos (modo oscuro) */
--text, --muted          /* Texto */
--accent                 /* Color de acento (ámbar por defecto) */
--font-sans, --font-mono /* Tipografías */
```

El modo claro se activa añadiendo la clase `.light` a `<html>` (lo gestiona el toggle del nav y se persiste en `localStorage`).

## 🧩 Características

- ✅ **Modo claro/oscuro** persistente con `localStorage`
- ✅ **Filtrado de proyectos** por categoría (DevOps / IA / Redes)
- ✅ **Animaciones de scroll** vía IntersectionObserver
- ✅ **Marquee infinito** con tags tecnológicos
- ✅ **Terminal animada** con efecto typing en el hero
- ✅ **Formulario de contacto** con validación cliente
- ✅ **Responsive** (mobile-first, breakpoints a 900px y 640px)
- ✅ **Sin frameworks JS pesados** — Astro genera HTML estático con scripts mínimos
- ✅ **Tipografías**: Space Grotesk + JetBrains Mono (Google Fonts)

## 📦 Despliegue

El sitio es 100% estático tras `npm run build`. Sube `./dist/` a:

- **Netlify** / **Vercel** / **Cloudflare Pages**: drag & drop o `git push`
- **GitHub Pages**: con `astro.config.mjs` configurado a `site` + `base`
- **Tu propio Nginx / S3**: cualquier servidor estático

---

© 2026 Alex Morales · Hecho con Astro
