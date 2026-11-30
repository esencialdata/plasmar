export type Service = {
  slug: string;
  title: string;
  line: string;
  /** Frase corta para la lista de servicios. */
  short: string;
  deliverables: string[];
  /** Imagen que acompaña al servicio en la columna fija. */
  image: string;
  imageAlt: string;
};

// [PROVISIONAL] Textos de servicios pendientes de validación final por Aaron.
export const services: Service[] = [
  {
    slug: "identidad",
    short: "Logo, colores y reglas para que se vea igual en todas partes.",
    title: "Identidad de marca",
    line: "El nombre, el logo y las reglas para que tu marca se vea igual en un letrero, una factura o una pantalla.",
    deliverables: ["Logotipo", "Paleta y tipografía", "Papelería", "Señalética", "Manual"],
    image: "/media/proyectos/panfilo.jpg",
    imageAlt: "Mesero de Pánfilo con el logotipo bordado en el mandil",
  },
  {
    slug: "web",
    short: "Páginas rápidas que llevan a la gente a escribirte.",
    title: "Sitios web",
    line: "Páginas rápidas que explican lo que haces en diez segundos y llevan a la gente a escribirte.",
    deliverables: ["Landing", "Sitio corporativo", "Tienda en línea"],
    image: "/media/hero/hero-poster.jpg",
    imageAlt: "Cuadro del reel de proyectos de Plasmar",
  },
  {
    slug: "video",
    short: "Spots, animación de logo y reels hechos con tu marca.",
    title: "Video y motion",
    line: "Spots, animaciones de logo y reels hechos con tu marca, no con plantillas.",
    deliverables: ["Video-spots", "Animación de logo", "Reels"],
    image: "/media/proyectos/oishii.jpg",
    imageAlt: "Chef de Oishii emplatando nigiri",
  },
  {
    slug: "contenido",
    short: "Publicaciones de cada mes con diseño, foto y video.",
    title: "Contenido para redes",
    line: "Publicaciones de cada mes con el mismo cuidado que la identidad: diseño, foto y video corto.",
    deliverables: ["Calendario", "Diseño", "Video corto"],
    image: "/media/proyectos/jaar.jpg",
    imageAlt: "Anuncio de JAAR en una parada de autobús de noche",
  },
];
