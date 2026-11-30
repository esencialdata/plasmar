import { getWhatsAppUrl, siteConfig } from "@/content/site";

export function Header() {
  return (
    <header className="site-header">
      <a href="#inicio" className="wordmark" aria-label={`${siteConfig.name}, inicio`}>
        {siteConfig.name}
      </a>
      <nav aria-label="Principal">
        {siteConfig.nav
          .filter((item) => item.href !== "#contacto")
          .map((item) => (
            <a key={item.href} href={item.href} className="link">
              {item.label}
            </a>
          ))}
        <a className="pill pill-sm" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
          Escríbenos
        </a>
      </nav>
    </header>
  );
}
