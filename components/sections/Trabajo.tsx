"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppUrl, siteConfig } from "@/content/site";
import { showcaseProjects } from "@/content/projects";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { Arrow } from "@/components/ui/Arrow";

export function Trabajo() {
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = shelfRef.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = shelfRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".card");
    const step = card ? card.offsetWidth + 16 : 360;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  return (
    <section id="trabajo" className="section" data-tone="dark" aria-labelledby="titulo-trabajo">
      <div className="section-head">
        <hgroup className="rise">
          <p className="label">Trabajo</p>
          <h2 id="titulo-trabajo" className="h-section">
            {siteConfig.work.title}
          </h2>
        </hgroup>
        <a className="pill pill-solid rise" style={{ "--d": "80ms" } as React.CSSProperties} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
          Escríbenos
        </a>
      </div>
      <div className="shelf-wrap">
        <div className="shelf" ref={shelfRef} tabIndex={0} aria-label="Proyectos, desliza para ver más">
          {showcaseProjects.map((p, i) => (
            <article key={p.slug} className="card rise" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
              <div className="card-media">
                <VideoLoop
                  src={p.video}
                  poster={p.poster}
                  alt={`${p.client}: ${p.sector}`}
                  sizes="362px"
                  className="h-full w-full"
                />
              </div>
              <h3 className="card-cap" style={{ margin: 0, fontWeight: 400 }}>
                <span>{p.client}</span>
                <span>{p.disciplines.slice(0, 2).join(", ")}</span>
              </h3>
            </article>
          ))}
        </div>
        <div className="shelf-nav">
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Proyectos anteriores">
            <Arrow dir="left" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Más proyectos">
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
