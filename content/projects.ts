export type Project = {
  slug: string;
  client: string;
  sector: string;
  disciplines: string[];
  video: string;
  poster: string;
  accent?: string;
  /** Color de fondo del panel en la sección de trabajo, tomado de la marca. */
  ground: string;
  /** 'dark' si el fondo es oscuro (texto claro encima). */
  tone: "light" | "dark";
  order: number;
};

// [PROVISIONAL] Giros y disciplinas marcados como provisionales se actualizarán con el copy final de Aaron.
export const projects: Project[] = [
  {
    slug: "huma",
    client: "HUMA",
    sector: "Hotel boutique · Riviera Maya", // [PROVISIONAL]
    disciplines: ["Identidad", "Señalética", "Video"], // [PROVISIONAL]
    video: "/media/proyectos/huma.mp4",
    poster: "/media/proyectos/huma.jpg",
    accent: "#B87D4B",
    ground: "#1E382D",
    tone: "dark",
    order: 1,
  },
  {
    slug: "panfilo",
    client: "Pánfilo",
    sector: "Cocina mexicana al fuego", // [PROVISIONAL]
    disciplines: ["Identidad", "Papelería", "Interiorismo gráfico"], // [PROVISIONAL]
    video: "/media/proyectos/panfilo.mp4",
    poster: "/media/proyectos/panfilo.jpg",
    accent: "#A83824",
    ground: "#23291F",
    tone: "dark",
    order: 2,
  },
  {
    slug: "jaar",
    client: "JAAR",
    sector: "Movilidad privada", // [PROVISIONAL]
    disciplines: ["Identidad", "Campaña"], // [PROVISIONAL]
    video: "/media/proyectos/jaar.mp4",
    poster: "/media/proyectos/jaar.jpg",
    accent: "#2B3A42",
    ground: "#E9E7E3",
    tone: "light",
    order: 3,
  },
  {
    slug: "oishii",
    client: "Oishii",
    sector: "Sushi bar · Querétaro", // [PROVISIONAL]
    disciplines: ["Identidad", "Empaque", "Motion"], // [PROVISIONAL]
    video: "/media/proyectos/oishii.mp4",
    poster: "/media/proyectos/oishii.jpg",
    accent: "#D13B27",
    ground: "#F36162",
    tone: "light",
    order: 4,
  },
  {
    slug: "ksg",
    client: "KSG",
    sector: "Soluciones gráficas", // [PROVISIONAL]
    disciplines: ["Identidad", "Stand", "Flotilla"], // [PROVISIONAL]
    video: "/media/proyectos/ksg.mp4",
    poster: "/media/proyectos/ksg.jpg",
    accent: "#1F5EA8",
    ground: "#111111",
    tone: "dark",
    order: 5,
  },
  {
    slug: "qualister",
    client: "Qualister",
    sector: "[PROVISIONAL]",
    disciplines: ["[PROVISIONAL]"],
    video: "/media/proyectos/qualister.mp4",
    poster: "/media/proyectos/qualister.jpg",
    accent: "#2D5B52",
    ground: "#C7CBCF",
    tone: "light",
    order: 6,
  },
  {
    slug: "imagorama",
    client: "Imagorama",
    sector: "[PROVISIONAL]",
    disciplines: ["[PROVISIONAL]"],
    video: "",
    poster: "",
    accent: "#6B4E3D",
    ground: "#2A2622",
    tone: "dark",
    order: 7,
  },
];

export const sortedProjects: Project[] = [...projects].sort(
  (a, b) => a.order - b.order
);

/** Proyectos con clip listo: los que entran a la secuencia de trabajo. */
export const showcaseProjects: Project[] = sortedProjects.filter(
  (p) => p.video.trim().length > 0
);
