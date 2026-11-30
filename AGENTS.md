# Plasmar · sitio web — instrucciones para agentes

Este archivo manda. GEMINI.md y CLAUDE.md solo apuntan aquí.
Antes de trabajar, lee `docs/spec.md` (qué se construye) y `docs/tareas.md` (qué sigue). Al terminar una tarea, márcala en `docs/tareas.md` con fecha y una línea de qué hiciste.

## Qué es
Plasmar es el estudio creativo de Aaron (Querétaro, MX): branding, sitios web, video y contenido para redes.
El sitio es una sola página que muestra el trabajo rápido y lleva a WhatsApp. Referencia de tono y estructura: wearecollins.com. Modelo de la sección de trabajo: los casos de Pentagram, un clip corto en loop por proyecto.

## Stack (no cambiar sin preguntar)
- Next.js (App Router, TypeScript), Tailwind CSS. Sin librerías de UI pesadas.
- Animación: CSS y, solo si hace falta, Motion (framer-motion). Nada de GSAP ni Three.js para la v1.
- Despliegue: Vercel. Los agentes no despliegan, no crean cuentas ni cambian configuraciones; eso lo hace Aaron.

## Arquitectura modular
- Una sección = un componente en `components/sections/` (Hero, Trabajo, Servicios, Estudio, Contacto, Footer).
- Piezas reutilizables en `components/ui/` (VideoLoop, ProjectCard, Button, Container, SectionTitle).
- Todo el contenido vive en `content/` como datos tipados: `content/projects.ts`, `content/services.ts`, `content/site.ts` (textos, WhatsApp, redes). Agregar un proyecto = agregar un objeto, sin tocar componentes.
- La página `app/page.tsx` solo ordena secciones.
- Medios en `public/media/` (ver spec). Nunca enlazar videos de terceros.

## Criterio de diseño
- Tiene que verse hecho por personas, no por IA: nada de degradados morados, glassmorphism, tarjetas con sombra genérica, emojis, íconos de librería por todos lados ni hero con "Transformamos tu marca".
- Tipografía grande y con carácter, mucho aire, retícula clara, el trabajo manda y el texto acompaña.
- Paleta neutra (papel, tinta, un acento) para que los colores de cada marca del portafolio luzcan.
- Movimiento sobrio: entradas cortas, videos en loop, nada de scroll-jacking.

## Video y rendimiento (obligatorio)
- `<video autoplay muted loop playsInline preload="metadata" poster=...>`; en la sección de trabajo, reproducir solo cuando el video está en pantalla (IntersectionObserver) y pausar al salir.
- Con `prefers-reduced-motion`, mostrar el poster sin reproducir.
- Cada video con poster JPG. Objetivo: LCP < 2.5 s en móvil 4G; el hero no debe bloquear el primer render.
- Móvil primero: todo funciona a 375 px, sin scroll horizontal.

## Reglas de trabajo
- Español en textos del sitio. Textos marcados `[PROVISIONAL]` en `content/` se reemplazan cuando Aaron mande el copy.
- Cambios chicos y verificables; correr `npm run build` y `npm run lint` antes de dar algo por terminado.
- Si algo es complejo o no sale, anótalo en `docs/tareas.md` como bloqueado y sigue con lo demás.

## Dirección de diseño fijada (30 nov 2026) — referencia: wearecollins.com — no cambiar sin pedirlo a Aaron
- Estructura (como Collins): header fijo (PLASMAR a la izquierda, menú y botón píldora a la derecha; se esconde al bajar y regresa con fondo al subir) → inicio con frase en serif centrada y nombres de clientes en píldoras → reel en tarjeta redondeada (16 px) con botón "Ver reel completo" (diálogo) → Servicios en lista con divisores → Trabajo: el fondo de toda la página pasa a oscuro y aparece una repisa horizontal de tarjetas verticales 9:16 de alturas escalonadas con video → Estudio en panel de color (terracota `--inset`) con comparador boceto/render → footer oscuro con enlaces grandes en serif.
- Cada sección lleva `data-tone` (light/dark). `components/ui/PageEffects.tsx` pone `data-bg` en <html> (fondo de la página) y `data-head` (estado del header).
- Tipografía: Newsreader (serif, títulos) y Hanken Grotesk (sans, texto y UI), archivos locales en `app/fonts/`. Nada de Inter.
- Color: papel `#f6f5f1`, tinta `#15110e`, terracota `#8e5641` solo en el panel de Estudio. Sin acento de color en botones: píldoras sólidas en tinta (o papel sobre oscuro).
- Encabezados de sección: etiqueta pequeña en minúscula ("Servicios") + frase en serif + botón píldora. Prohibido: mayúsculas espaciadas en etiquetas, numeración 01/02/03, degradados, sombras, íconos decorativos, flechas ↗, monoespaciadas.
- Estilos de la página en `app/globals.css` (clases propias); Tailwind solo para utilidades sueltas.
