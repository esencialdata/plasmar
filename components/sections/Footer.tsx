import { getWhatsAppUrl, siteConfig } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const links = siteConfig.nav.filter((n) => n.href !== "#contacto");
  return (
    <footer id="contacto" className="site-footer" data-tone="dark">
      <div className="foot-main">
        <ul className="foot-links rise">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="foot-row rise" style={{ "--d": "100ms" } as React.CSSProperties}>
          <a className="pill pill-solid pill-sm" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            {siteConfig.whatsapp.label}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          {siteConfig.contact.instagramUrl ? (
            <a href={siteConfig.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : (
            <span>Instagram {siteConfig.contact.instagramHandle}</span>
          )}
        </div>
      </div>
      <div className="foot-base">
        <span>
          {siteConfig.name} · {siteConfig.location}
        </span>
        <div>
          {siteConfig.footer.privacyHref ? (
            <a href={siteConfig.footer.privacyHref}>{siteConfig.footer.privacyLabel}</a>
          ) : (
            <span>{siteConfig.footer.privacyLabel}</span>
          )}
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
