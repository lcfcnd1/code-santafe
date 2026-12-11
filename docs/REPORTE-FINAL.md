# Reporte final — Sitio CODE (proof of concept)

Sitio estático para el **Complejo Astronómico CODE** (Santa Fe, Argentina), migrado desde [ObsCODE](https://sites.google.com/site/obscode/).

## Estructura del sitio

| Sección | Contenido principal |
|--------|---------------------|
| **Visitá el CODE** | Horarios, planetario GOTO, cartelera, museos, turnos escolares/grupos, CODE móvil, tienda, predio |
| **Institución** | Historia, socios, donaciones, declaratorias, memoria, miembros, enlaces |
| **Actividades y cursos** | Talleres, FIQ/UNL, Pro-Am, radio, ExpoCODE, eventos |
| **Noticias y cielo** | Noticias del UniVerso, efemérides, cometas, eclipses (archivo) |
| **Galerías y patrimonio** | Astrofotografía, instrumentos, Cooke, visitantes, medios |
| **LIADA** | Congreso 2026, disertantes, galería, meteorítica |
| **Contacto** | Home `#contacto` + datos en pie de página |
| **Archivo** | [`/archivo`](/archivo) — índice alfabético de las 103 páginas publicadas |

Detalle del menú: [`PLAN-NAVEGACION.md`](./PLAN-NAVEGACION.md).

**URLs:** se conservan los slugs del Google Site (`/historia-del-code`, `/horarios-de-atención`, etc.); `home` → `/`.

## Cómo correr y construir

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # salida en dist/
npm run preview
```

Verificación completa (imágenes + build + assets):

```bash
npm run verify
```

## Cloudflare Pages

1. Repositorio conectado a GitHub.
2. **Build command:** `npm run build`
3. **Build output directory:** `dist`
4. **Node:** 22+ (`NODE_VERSION=22` si hace falta)

Opcional en CI: `npm run verify` como paso previo al deploy.

## Standalone / Google

- **618 imágenes** en `public/images/`; ningún `src` de imagen apunta a Google.
- Tipografía **Bitter** empaquetada (`@fontsource/bitter`), sin Google Fonts.
- Tras `npm run build`, `npm run verify:google-assets` comprueba **0 referencias a assets de Google** en `dist/` (html/css/js): sin `googleusercontent`, `gstatic`, ni imágenes alojadas en `sites.google.com`.
- **Sí se mantienen** enlaces normales a Forms, Drive, YouTube, Facebook, mapas y otros sitios del ecosistema CODE en dominios de Google (solo como `<a href>`, no como assets del sitio).
- En el HTML exportado, muchas imágenes tenían `link` al sitio clásico `observatoriocode/...jpg` (404); el build usa el archivo local y **no** envuelve la foto en ese enlace.

## Páginas no publicadas (vacías en el sitio viejo)

No tienen ruta propia; el contenido equivalente está en otras URLs:

| Slug | Motivo |
|------|--------|
| `untitled-page_2` | Sin contenido |
| `prof-victorio-capolongo` | Vacía (ver in memoriam + Cooke) |
| `museo-del-aire-y-del-espacio` | Vacía (ver `museo-del-aire-y-del-espacio-code`) |
| `publicaciones-del-desarrollo-de-las-obras` | Vacía |
| `visitantes-y-homenajes` | Vacía (ver `visitantes-en-el-code`) |
| `equinoccio-de-primavera-2025` | Vacía |

## Renombres editoriales

| Slug | Título en el sitio nuevo |
|------|---------------------------|
| `untitled-page_1` | XXI Congreso LIADA 2026 en imágenes |
| `untitled-page` | Inscripción de expositores |
| `untitled-page_3` | Noche de Observación Lunar 2022 — datos |

## Enlaces rotos corregidos en contenido

| URL vieja (404) | Redirección editorial |
|-----------------|------------------------|
| `/planetario-code` | `/planetario-goto-ex-3-oscar-alfredo-turone` |
| `/equinoccio-de-primavera-2019` | `/equinoccio-de-primavera-2026` |

## Contenido incrustado vacío (9 bloques)

Sin recuperar en el export original; el sitio muestra un aviso:

- Actividades del Fin de Semana (2)
- Declaratorias de Interés del futuro Planetario (6)
- Instrumentos astronómicos (1)

## Para que el CODE revise (desactualizado o sensible)

1. **Horarios y precios** — p. ej. “Horarios de atención” menciona bono contribución **$25** y funciones/documentales antiguos; confirmar valores y cartelera vigente.
2. **Cartelera del planetario** — textos y afiches por temporada; actualizar con frecuencia.
3. **Campañas de socios** — referencias 2022/23 y formularios; validar montos y vigencia.
4. **Eventos históricos** — eclipses, solsticios y congresos desde 2014 conviven con info permanente; decidir si destacar solo lo actual en home.
5. **Menú del sitio viejo** — muchos ítems apuntaban a **otros Google Sites** del CODE (no migrados aquí); siguen como enlaces externos donde el texto original los citaba.
6. **MEMORIA CODE 2025**, **ExpoCODE 2026**, **LIADA 2026** — fechas y formularios deben alinearse con la agenda institucional.
7. **Contacto** — teléfonos y correos tomados del inventario; verificar WhatsApp y casillas activas.
8. **Mapa** — iframe OpenStreetMap es aproximado; ajustar coordenadas si hace falta precisión.

## Estadísticas de migración

- **109** páginas inventariadas en `src/data/pages.json`
- **103** rutas HTML generadas (+ home + archivo)
- **618** imágenes locales
- **6** páginas vacías excluidas