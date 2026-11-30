export type NavItem = {
  label: string;
  href: string;
};

// [PROVISIONAL] Textos, teléfono de WhatsApp, correo y redes provisionales hasta recibir datos finales de Aaron.
export const siteConfig = {
  name: "Plasmar",
  tagline: "Estudio de identidad, web y video en Querétaro",
  location: "Querétaro, México",
  city: "Querétaro",
  url: "https://plasmar.mx", // [PROVISIONAL]
  description:
    "Plasmar es un estudio de Querétaro que hace identidad de marca, sitios web, video y contenido para redes.",
  nav: [
    { label: "Trabajo", href: "#trabajo" },
    { label: "Servicios", href: "#servicios" },
    { label: "Estudio", href: "#estudio" },
    { label: "Contacto", href: "#contacto" },
  ] satisfies NavItem[],
  whatsapp: {
    phone: "52XXXXXXXXXX", // [PROVISIONAL]
    display: "442 000 0000", // [PROVISIONAL]
    message: "Hola, vi el sitio de Plasmar y quiero platicar de un proyecto.",
    label: "Escríbenos por WhatsApp",
  },
  contact: {
    email: "hola@plasmar.mx", // [PROVISIONAL]
    instagramHandle: "@plasmar.mx", // [PROVISIONAL]
    instagramUrl: "", // [PROVISIONAL]
  },
  hero: {
    title: "Plasmar",
    // [PROVISIONAL] Frase principal del inicio.
    headline: "Que tu marca se vea como lo que vale.",
    clientsLabel: "Marcas con las que hemos trabajado",
    // [PROVISIONAL]
    sentence:
      "Estudio en Querétaro. Diseñamos identidades, sitios y video, y los vemos funcionar en la calle.",
    reel: "/media/hero/hero.mp4",
    reelWebm: "/media/hero/hero.webm",
    reelPoster: "/media/hero/hero-poster.jpg",
  },
  services: {
    title: "Cuatro maneras de que tu negocio se vea profesional.", // [PROVISIONAL]
  },
  work: {
    title: "Marcas que ya están en la calle, funcionando.", // [PROVISIONAL]
  },
  studio: {
    title: "Del boceto a la calle.", // [PROVISIONAL]
    statement:
      "Empezamos entendiendo el negocio y dibujando. Terminamos cuando la marca ya está afuera: en el letrero, la camioneta, el empaque y la pantalla.", // [PROVISIONAL]
    compare: {
      before: "/media/estudio/ksg-boceto.jpg",
      after: "/media/estudio/ksg-render.jpg",
      caption: "Stand de KSG: boceto y render final.",
      label: "Comparar boceto y render del stand de KSG",
    },
  },
  contactSection: {
    title: "Hablemos", // [PROVISIONAL]
    note: "Cuéntanos qué necesitas y te respondemos el mismo día.", // [PROVISIONAL]
  },
  footer: {
    privacyLabel: "Aviso de privacidad",
    privacyHref: "", // Pendiente según spec
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const phone = siteConfig.whatsapp.phone.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    customMessage ?? siteConfig.whatsapp.message
  );
  const target = phone.length >= 10 ? phone : siteConfig.whatsapp.phone;
  return `https://wa.me/${target}?text=${message}`;
}
