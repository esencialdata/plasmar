"use client";

import { useEffect } from "react";

/**
 * Efectos globales de la página:
 * 1) Cambia el color del texto fijo (header y título) según el fondo de la sección que está debajo
 *    (atributo data-tone en cada sección o panel).
 * 2) Entradas: agrega .in a cada .rise cuando entra en pantalla (una sola vez).
 */
export function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const toned = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));

    const updateTone = () => {
      const probe = Math.min(window.innerHeight * 0.12, 90);
      let tone = "light";
      for (const el of toned) {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) tone = el.dataset.tone ?? "light";
      }
      root.dataset.tone = tone;
      // Fondo de la página: cambia cuando una sección oscura llega a media pantalla.
      const mid = window.innerHeight * 0.55;
      let bg = "light";
      for (const el of toned) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) bg = el.dataset.tone ?? "light";
      }
      root.dataset.bg = bg;
    };
    // Header: se esconde al bajar y regresa con fondo al subir.
    let lastY = window.scrollY;
    const updateHead = () => {
      const y = window.scrollY;
      if (y < 120) root.dataset.head = "top";
      else if (y > lastY + 4) root.dataset.head = "hidden";
      else if (y < lastY - 4) root.dataset.head = "solid";
      lastY = y;
    };
    const onScroll = () => {
      updateTone();
      updateHead();
    };
    updateTone();
    updateHead();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateTone);

    const rises = Array.from(document.querySelectorAll<HTMLElement>(".rise"));
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      rises.forEach((el) => io?.observe(el));
    } else {
      rises.forEach((el) => el.classList.add("in"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateTone);
      io?.disconnect();
    };
  }, []);

  return null;
}
