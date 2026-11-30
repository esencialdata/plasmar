"use client";

import { useRef, useState } from "react";
import { getWhatsAppUrl } from "@/content/site";
import type { Service } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Lista de servicios con píldora deslizante: al pasar el mouse (o enfocar con teclado)
 * una píldora oscura se mueve a la fila activa y las demás se atenúan.
 */
export function SvcList({ services }: { services: Service[] }) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState({ top: 0, height: 0 });

  const activate = (i: number, el: HTMLElement) => {
    setBox({ top: el.offsetTop, height: el.offsetHeight });
    setActive(i);
  };

  // .rise va en un div aparte: React reescribe el className del <ul> y borraría la clase .in.
  return (
    <div className="rise">
      <ul
        ref={listRef}
        className={`svc-list${active !== null ? " has-active" : ""}`}
        onMouseLeave={() => setActive(null)}
        onBlur={(e) => {
          if (!listRef.current?.contains(e.relatedTarget as Node | null))
            setActive(null);
        }}
      >
        <span
          className="svc-thumb"
          aria-hidden="true"
          style={{ top: box.top, height: box.height }}
        />
        {services.map((s, i) => (
          <li
            key={s.slug}
            className={active === i ? "active" : undefined}
            onMouseEnter={(e) => activate(i, e.currentTarget)}
            onFocus={(e) => activate(i, e.currentTarget)}
          >
            <a
              href={getWhatsAppUrl(
                `Hola, me interesa ${s.title.toLowerCase()} con Plasmar.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="svc-title">{s.title}</span>
              <span className="svc-line">{s.short}</span>
              <Arrow className="svc-arrow" size={16} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
