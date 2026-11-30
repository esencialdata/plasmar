# Tablero · Plasmar web

Formato: `- [ ] tarea — responsable` ; al cerrar: `- [x] tarea — responsable — AAAA-MM-DD — nota`.
Responsables: Antigravity (base), Codex o Claude (lo complejo), Aaron (contenido y despliegue).

## Fase 1 · Base funcional
- [x] Crear proyecto Next.js (App Router, TS, Tailwind, ESLint) en esta carpeta sin borrar AGENTS.md ni docs/ — Antigravity — 2026-11-30 — Inicializado Next.js 15 + React 19 + Tailwind v4 + ESLint conservando AGENTS.md, docs/ y public/media/.
- [x] Estructura `components/sections`, `components/ui`, `content/` según AGENTS.md — Antigravity — 2026-11-30 — Creada arquitectura modular en `components/sections/`, `components/ui/`, `content/` y `app/page.tsx` como ensamblador.
- [x] `content/site.ts`, `content/projects.ts`, `content/services.ts` con los datos de docs/spec.md — Antigravity — 2026-11-30 — Datos tipados cargados con los 7 proyectos, 4 servicios y copy `[PROVISIONAL]` de la especificación.
- [x] Componente `VideoLoop` (autoplay en pantalla, pausa fuera, poster, reduced-motion, sin video → solo poster) — Antigravity — 2026-11-30 — Implementado con `IntersectionObserver`, soporte a `prefers-reduced-motion`, `preload="metadata"` y fallback a poster/placeholder cuando falta el clip o imagen.
- [x] Header con menú móvil — Antigravity — 2026-11-30 — Header fijo transparente sobre el hero, fondo papel al hacer scroll y menú móvil a pantalla completa con cierre por `Escape` y bloqueo de scroll.
- [x] Hero con video y textos — Antigravity — 2026-11-30 — Hero `100svh` con video en loop (`object-cover`), contraste editorial, titular, subtítulo, botón a WhatsApp e indicador de scroll.
- [x] Trabajo: retícula de `ProjectCard` desde `content/projects.ts` — Antigravity — 2026-11-30 — Retícula responsiva 9:16 (1 col móvil, 2 tablet, 3 desktop) con reproducción en pantalla y micro-interacción sobria al hover.
- [x] Servicios, Estudio, Contacto, Footer — Antigravity — 2026-11-30 — Secciones editoriales sin íconos: lista de servicios con entregables, estudio con 3 pasos y franja de clientes, cierre en tinta con contacto y footer.
- [x] Botón y enlace de WhatsApp con mensaje prellenado — Antigravity — 2026-11-30 — Helper `getWhatsAppUrl()` en `content/site.ts` y componente `Button` conectado en Header, menú móvil, Hero y Contacto.
- [x] Metadatos, Open Graph, favicon provisional — Antigravity — 2026-11-30 — Configurados en `app/layout.tsx` (`es_MX`, imagen OG del poster del hero, fuente local `Inter Tight` con `next/font/local`) y monograma en `app/icon.svg`.
- [x] `npm run build` y `npm run lint` sin errores; revisar a 375, 768 y 1440 px — Antigravity — 2026-11-30 — `npm run build` y `npm run lint` limpios; verificado en navegador a 375, 768 y 1440 px sin scroll horizontal.

## Fase 2 · Pulido
- [ ] Animaciones de entrada sobrias (revelado de títulos, tarjetas) — Antigravity
- [ ] Hover de tarjetas de trabajo — Antigravity
- [ ] Revisión de rendimiento (Lighthouse móvil ≥ 90) — Codex/Claude
- [ ] Revisión de diseño contra el criterio de AGENTS.md — Claude

## Contenido (Aaron)
- [ ] Copy final (reemplazar [PROVISIONAL])
- [ ] Número de WhatsApp, correo e Instagram
- [ ] Descargar de iCloud y copiar clips/posters de plasmar-galeria a public/media
- [ ] Clips verticales de Pánfilo, JAAR, Oishii e Imagorama — Claude
- [ ] Hero corto (~30 s) en MP4 + WebM — Claude
- [ ] Logo de Plasmar
- [ ] Permiso de cada cliente para mostrar su trabajo

## Despliegue (Aaron)
- [ ] Repo en GitHub y conexión a Vercel
- [ ] Dominio

## Bloqueos
(ninguno)
