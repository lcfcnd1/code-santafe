# Complejo Astronómico CODE — Sitio web (proof of concept)

Sitio estático moderno para el [Complejo Astronómico CODE](https://sites.google.com/site/obscode/) (Santa Fe, Argentina). Reemplaza el Google Site heredado manteniendo el contenido en español.

## Stack

- [Astro](https://astro.build) 7 — HTML estático
- Tailwind CSS 4
- Contenido fuente: `src/data/pages.json` (109 páginas del inventario)
- Imágenes locales: `public/images/` (standalone, sin hotlinks a Google)

## Desarrollo

Requisitos: Node.js ≥ 22 (ver `package.json`).

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

Salida: **`dist/`** (directorio a configurar en Cloudflare Pages).

## Cloudflare Pages

1. Conectar el repositorio de GitHub a Cloudflare Pages.
2. **Build command:** `npm run build`
3. **Build output directory:** `dist`
4. **Node version:** 22 o superior (`NODE_VERSION=22` si hace falta).

## Documentación del proyecto

- [Plan de navegación](docs/PLAN-NAVEGACION.md)
- [Estado de imágenes](docs/ESTADO-IMAGENES.md)
- [Lista de páginas](docs/pages-list.txt)

## Estado actual

**Fase 2:** Render de bloques desde `pages.json`, lightbox en galerías, home con hero real y archivo completo. Imágenes **427/618** (img-1…img-3). Pendiente: img-4, img-5 y reporte final.