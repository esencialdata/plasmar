"use client";

import { useState } from "react";
import { getWhatsAppUrl, siteConfig } from "@/content/site";

export function Estudio() {
  const [pos, setPos] = useState(50);
  const c = siteConfig.studio.compare;
  return (
    <section id="estudio" className="studio" data-tone="dark" aria-labelledby="titulo-estudio">
      <div className="inset">
        <div className="inset-copy">
          <p className="label rise">Estudio</p>
          <h2 id="titulo-estudio" className="h-section rise">
            {siteConfig.studio.title}
          </h2>
          <p className="body rise" style={{ "--d": "80ms" } as React.CSSProperties}>
            {siteConfig.studio.statement}
          </p>
          <a className="pill rise" style={{ "--d": "140ms" } as React.CSSProperties} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            Empecemos tu proyecto
          </a>
        </div>
        <figure className="rise" style={{ margin: 0, "--d": "120ms" } as React.CSSProperties}>
          <div className="compare" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.after} alt="Render del stand de KSG" width={1600} height={900} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="top" src={c.before} alt="Boceto a lápiz del stand de KSG" width={1600} height={900} loading="lazy" />
            <span className="handle" aria-hidden="true" />
            <span className="knob" aria-hidden="true">
              <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
                <path d="M5 1L1 5l4 4M13 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </span>
            <span className="compare-tag l">Boceto</span>
            <span className="compare-tag r">Render</span>
            <input type="range" min={0} max={100} value={pos} aria-label={c.label} onChange={(e) => setPos(Number(e.target.value))} />
          </div>
        </figure>
      </div>
    </section>
  );
}
