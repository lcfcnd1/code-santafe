# Plan de navegación — Complejo Astronómico CODE

Migración del sitio [ObsCODE](https://sites.google.com/site/obscode/) (109 páginas en `src/data/pages.json`) hacia un sitio estático Astro con menú agrupado.

## Principios

1. **URLs:** se conserva el slug de Google Sites (`/historia-del-code`, `/horarios-de-atención`, etc.), excepto `home` → `/` y `home/vistas-…` → `/vistas-del-code-desde-el-espacio`.
2. **Menú:** agrupación editorial en `src/config/navigation.ts` (no replica el menú plano de 130+ ítems).
3. **Nada invisible:** las páginas que no están en el menú principal aparecerán en un índice “Archivo completo” (fase final) y siguen enlazadas desde el contenido migrado.
4. **Enlaces externos** del sitio viejo (otros Google Sites del CODE, Wix, Photos) se mantienen como links salientes; no se hotlinkea imágenes de Google.

## Secciones del menú nuevo

| Sección | Contenido |
|--------|-----------|
| **Visitá el CODE** | Horarios, público, predio, planetario, cartelera, museos, turnos escolares/grupos, CODE móvil, tienda, vistas satelitales |
| **Institución** | Historia, acta, miembros, socios, donaciones, declaratorias, memoria, personalidades, enlaces, logo |
| **Actividades y cursos** | Actividades, FIQ, NGs, materias, aula, Pro-Am, radio, ExpoCODE, eventos educativos |
| **Noticias y cielo** | Noticias del UniVerso, efemérides (solsticios, equinoccios, cometas, conjunciones) |
| **Galerías y patrimonio** | Imágenes, astrofotografía, visitantes, instrumentos, Cooke, modelismo, ExpoEspacio, medios |
| **LIADA** | Congreso 2026, disertantes, galería del congreso, meteorítica, inscripción expositores |
| **Contacto** | Ancla en home + datos en pie |

## Renombrados (Untitled page)

| Slug viejo | Título nuevo en el sitio |
|-----------|---------------------------|
| `untitled-page_1` | XXI Congreso LIADA 2026 en imágenes |
| `untitled-page` | Inscripción de expositores (formulario) |
| `untitled-page_3` | Noche de Observación Lunar 2022 — datos |

## Páginas excluidas (vacías)

No generan ruta estática; el contenido institucional equivalente está en otras URLs:

- `untitled-page_2`
- `prof-victorio-capolongo` (usar in memoriam + telescopio Cooke)
- `museo-del-aire-y-del-espacio` (usar `museo-del-aire-y-del-espacio-code`)
- `publicaciones-del-desarrollo-de-las-obras`
- `visitantes-y-homenajes` (usar `visitantes-en-el-code`)
- `equinoccio-de-primavera-2025` (vacía)

## Archivo / menú secundario (fase final)

Páginas con slugs propios que quedarán en **Archivo** o en subíndices temáticos (eclipses, fenómenos, homenajes, prensa):

- Eclipses (2015, 2018, 2019, 2022, anular, etc.)
- Halo solar 2014, luces en Setúbal, OVNI/herbicida, vandalismo
- Apollo 11, diarios soviéticos, Yo estuve allí…
- Premios ARME, gran evento solidario, inauguración Reconquista
- Invitación SLA, Manuel Rojas Aquije, Casa Gris / día del amigo
- Solicitud material ExpoEspacio, Noche observación lunar 2022 (contenido en `untitled-page_3`)
- Reportajes eclipse 2018, etc.

Lista canónica: `docs/pages-list.txt` (109 filas).

## Diseño visual (marca)

- Fondo oscuro `#0d1117` / superficies `#161b22`
- Acento amarillo marca `#f0c419` (reemplaza el #FFFF00 del sitio viejo)
- Tipografía principal: **Bitter** (como el sitio actual)
- Logo oficial: `public/images/logo-code.png` (pendiente lote de imágenes)

## Próximos pasos técnicos

1. Completar `public/images/` (img-2 … img-5).
2. Componente `ContentBlocks` para `pages.json` → HTML (imágenes locales, links internos reescritos).
3. Lightbox en galerías.
4. Mapa OpenStreetMap embed en contacto.
5. Verificación: `rg` en `dist/` sin `googleusercontent` / assets de Google Sites.