import { getWhatsAppUrl, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { SvcList } from "@/components/ui/SvcList";

export function Servicios() {
  return (
    <section id="servicios" className="section" data-tone="light" aria-labelledby="titulo-servicios">
      <div className="section-head">
        <hgroup className="rise">
          <p className="label">Servicios</p>
          <h2 id="titulo-servicios" className="h-section">
            {siteConfig.services.title}
          </h2>
        </hgroup>
        <a className="pill pill-solid rise" style={{ "--d": "80ms" } as React.CSSProperties} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
          Cotiza tu proyecto
        </a>
      </div>
      <SvcList services={services} />
    </section>
  );
}
