# Municipalidad de Bernardo Larroudé — sitio web

React + Vite + React Router.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
```

## Rutas

| Ruta      | Página                       |
|-----------|------------------------------|
| `/`       | Inicio · Municipalidad       |
| `/termas` | Termas Larroudé · Parque Termal |

Los links del header/footer con `#` (ej. `/#tramites`) llevan a esa sección del inicio desde cualquier página.

## Estructura

```
src/
├── main.jsx, App.jsx        entrada y rutas
├── components/              Layout, TopBar, Header, Footer, ScrollManager
├── pages/                   Home.jsx, Termas.jsx (arman las secciones)
├── sections/home/           secciones del inicio
├── sections/termas/         secciones de Termas
├── hooks/useDocumentTitle.js
└── styles/global.css        estilos globales (clases .btn, .card, grillas, responsive)
public/assets/               imágenes, logo y video
```

> Si se publica en un hosting estático, configurar el fallback a `index.html`
> para que `/termas` funcione al recargar la página.
