import { siteConfig } from "@/content/site";
import { sortedProjects } from "@/content/projects";
import { ReelCard } from "@/components/ui/ReelCard";

export function Hero() {
  return (
    <>
      <section id="inicio" className="intro" data-tone="light" aria-labelledby="titulo-inicio">
        <h1 id="titulo-inicio" className="rise">
          {siteConfig.hero.headline}
        </h1>
        <div className="clients rise" style={{ "--d": "160ms" } as React.CSSProperties}>
          <p>{siteConfig.hero.clientsLabel}</p>
          <ul>
            {sortedProjects.map((p) => (
              <li key={p.slug}>{p.client}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="reel" data-tone="light" aria-label="Reel de proyectos">
        <ReelCard
          src={siteConfig.hero.reel}
          webm={siteConfig.hero.reelWebm}
          poster={siteConfig.hero.reelPoster}
        />
      </section>
    </>
  );
}
