# Plasmar · especificación v1

Objetivo: una página funcional para empezar a mostrar Plasmar a prospectos. Una sola página, 6–7 proyectos, contacto por WhatsApp. Sin páginas de caso en la v1.

## Orden de secciones (`app/page.tsx`)
1. **Header** — fijo, transparente sobre el hero y con fondo papel al hacer scroll. Izquierda: "Plasmar" (wordmark en texto hasta tener el logo). Derecha: Trabajo · Servicios · Estudio · botón "WhatsApp". En móvil: menú a pantalla completa.
2. **Hero** — video a pantalla completa (`object-fit: cover`), loop, sin sonido. Encima, abajo a la izquierda, título grande + subtítulo + botón. Indicador discreto de scroll.
3. **Trabajo** — retícula de clips verticales 9:16, uno por proyecto. Desktop 3 columnas, tablet 2, móvil 1 (o carrusel horizontal con scroll-snap). Cada tarjeta: video en loop (solo corre en pantalla), nombre del cliente, giro y disciplinas. Al pasar el cursor, el nombre sube y el video se aclara un poco. Sin clic a caso en v1.
4. **Servicios** — lista editorial a todo lo ancho, tipografía grande, una fila por servicio con línea corta y ejemplos de entregables. Sin íconos.
5. **Estudio** — párrafo corto de cómo trabajamos + 3 pasos (Entender, Diseñar, Producir). Opcional: una franja con logos de clientes en gris.
6. **Contacto** — llamada final grande, botón WhatsApp con mensaje prellenado, correo y ciudad.
7. **Footer** — © Plasmar, Querétaro, Instagram, aviso de privacidad (enlace pendiente).

## Datos (`content/`)
```ts
// content/projects.ts
export type Project = {
  slug: string;           // 'huma'
  client: string;         // 'HUMA'
  sector: string;         // 'Hotel boutique · Riviera Maya'
  disciplines: string[];  // ['Identidad', 'Señalética', 'Video']
  video: string;          // '/media/proyectos/huma.mp4'  (9:16, ~280x540 o 540x960)
  poster: string;         // '/media/proyectos/huma.jpg'
  accent?: string;        // color de la marca para detalles al hover
  order: number;
};
// content/services.ts  -> { title, line, deliverables: string[] }[]
// content/site.ts       -> textos de hero/estudio/contacto, whatsapp, email, instagram
```

## Proyectos (orden propuesto)
| slug | Cliente | Giro [PROVISIONAL] | Disciplinas [PROVISIONAL] | Clip vertical |
|---|---|---|---|---|
| huma | HUMA | Hotel boutique · Riviera Maya | Identidad, señalética, video | listo: 01-huma-clip-sol-web.mp4 |
| panfilo | Pánfilo | Cocina mexicana al fuego | Identidad, papelería, interiorismo gráfico | falta (hay bloque 16:9 del hero) |
| jaar | JAAR | Movilidad privada | Identidad, campaña | falta (hay bloque 16:9 del hero) |
| oishii | Oishii | Sushi bar · Querétaro | Identidad, empaque, motion | falta (hay clip 16:9 del reel) |
| ksg | KSG | Soluciones gráficas | Identidad, stand, flotilla | listo: 02-ksg-clip-van-logo-web.mp4 |
| qualister | Qualister | [PROVISIONAL] | [PROVISIONAL] | listo: 06-qualister-clip-medicion-web.mp4 |
| imagorama | Imagorama | [PROVISIONAL] | [PROVISIONAL] | falta (solo imagen 05-imagorama.jpg) |

Mientras falte un clip, la tarjeta usa el poster (imagen fija) — el componente debe aceptar `video` vacío.

## Medios
- Origen: `Desktop/ORDEN/plasmar-galeria/` (algunos archivos están solo en iCloud; descargarlos antes de copiar).
- Ya copiado: `public/media/hero/hero.mp4` (hero v19, 1280×720, 45 s, 7 MB) y `hero-poster.jpg`.
- Pendiente: versión corta del hero (~25–30 s) y exportar WebM además de MP4; posters JPG de cada clip; clips verticales de Pánfilo, JAAR, Oishii, Imagorama.
- Nombres: `public/media/proyectos/{slug}.mp4` y `{slug}.jpg`.

## Textos [PROVISIONAL]
- Hero, título: "Diseñamos marcas y las ponemos en movimiento."
- Hero, subtítulo: "Identidad, sitios web, video y contenido para redes. Estudio creativo en Querétaro."
- Hero, botón: "Platiquemos por WhatsApp"
- Trabajo, título: "Trabajo"
- Servicios:
  - Identidad de marca — "El nombre, el logo y todo lo que hace que te reconozcan." Entregables: logotipo, paleta, tipografía, papelería, señalética, manual.
  - Sitios web — "Páginas rápidas que explican lo que haces y te traen contactos." Entregables: landing, sitio corporativo, tienda en línea.
  - Video — "Spots y piezas de motion para lanzar, explicar o vender." Entregables: video-spots, animación de logo, reels.
  - Contenido para redes — "Publicaciones mensuales con la misma calidad que tu marca." Entregables: calendario, diseño, video corto.
- Estudio: "Somos un estudio pequeño. Primero entendemos tu negocio y a quién le vendes; después diseñamos y producimos todo en casa, del logo al video."
- Contacto, título: "¿Tienes un proyecto?"  Botón: "Escríbenos por WhatsApp"
- WhatsApp: `52XXXXXXXXXX` [PROVISIONAL] · mensaje: "Hola, vi el sitio de Plasmar y quiero platicar de un proyecto."
- Correo: `[PROVISIONAL]` · Instagram: `[PROVISIONAL]`

## Tipografía y color [PROVISIONAL hasta definir identidad de Plasmar]
- Display: una grotesca con carácter (p. ej. Inter Tight o la que defina Aaron); texto: la misma en pesos bajos. Cargar con `next/font`.
- Color: papel `#F4F1EC`, tinta `#141414`, acento a definir. Fondo del hero oscuro solo por el video.

## Fuera de la v1
Páginas de caso, blog, CMS, formularios con backend, multilenguaje.
