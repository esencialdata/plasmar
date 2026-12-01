"use client";

import { useEffect, useRef } from "react";

type ReelCardProps = { src: string; webm?: string; poster: string };

/**
 * Reel del inicio. Al hacer scroll la máscara se abre, el video crece y la tarjeta
 * baja un poco (parallax), igual que el reel de wearecollins.com.
 * El progreso (--p, de 0 a 1) se calcula con la posición de la tarjeta en pantalla:
 * empieza cuando su borde superior está al 90 % del alto de la ventana y termina
 * cuando la tarjeta queda centrada (así funciona igual en celular, donde la tarjeta
 * es baja). Curva ease-out. Sin JS o con movimiento reducido queda en 1.
 */
export function ReelCard({ src, webm, poster }: ReelCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const fullRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);

  // El preview NO arranca al cargar: empieza cuando el scroll casi terminó de agrandarlo
  // (--p ≥ 0.9). Ya iniciado, se pausa si sale de pantalla y sigue al volver.
  const startedRef = useRef(false);
  const visibleRef = useRef(true);
  const dialogOpenRef = useRef(false);

  useEffect(() => {
    const v = previewRef.current;
    const card = cardRef.current;
    if (!v || !card || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (!startedRef.current || dialogOpenRef.current) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const startPreview = () => {
      const v = previewRef.current;
      if (!v || startedRef.current || dialogOpenRef.current) return;
      startedRef.current = true;
      v.muted = true;
      v.currentTime = 0;
      v.play().catch(() => {
        // El navegador bloqueó la reproducción (p. ej. modo de bajo consumo en iPhone):
        // se vuelve a intentar con el siguiente scroll o toque.
        startedRef.current = false;
      });
    };
    const retryOnGesture = () => {
      const p = Number(card.style.getPropertyValue("--p") || 0);
      if (!startedRef.current && p >= 0.9) startPreview();
    };
    window.addEventListener("pointerdown", retryOnGesture, { passive: true });
    window.addEventListener("touchend", retryOnGesture, { passive: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Sin animación de scroll: arranca cuando la tarjeta ya se ve casi completa.
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.intersectionRatio >= 0.6) startPreview();
        },
        { threshold: [0, 0.6] },
      );
      io.observe(card);
      return () => {
        io.disconnect();
        window.removeEventListener("pointerdown", retryOnGesture);
        window.removeEventListener("touchend", retryOnGesture);
      };
    }
    const section = card.parentElement ?? card;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = section.getBoundingClientRect().top;
      const start = vh * 0.9;
      const end = Math.max(vh * 0.08, (vh - card.offsetHeight) / 2);
      const t = Math.min(
        1,
        Math.max(0, (start - top) / Math.max(1, start - end)),
      );
      const eased = 1 - (1 - t) * (1 - t);
      card.style.setProperty("--p", eased.toFixed(4));
      if (eased >= 0.9) startPreview();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointerdown", retryOnGesture);
      window.removeEventListener("touchend", retryOnGesture);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const open = () => {
    dialogOpenRef.current = true;
    previewRef.current?.pause();
    dialogRef.current?.showModal();
    const v = fullRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };
  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <div
        ref={cardRef}
        className="reel-card"
        role="button"
        tabIndex={0}
        aria-label="Ver el reel completo"
        onClick={open}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        }}
      >
        <div className="reel-inner">
          <video
            ref={previewRef}
            onError={(e) => {
              // Si el navegador acepta el webm pero no lo puede decodificar, cae al mp4.
              const v = e.currentTarget;
              if (v.currentSrc.endsWith(".webm")) {
                v.src = src;
                v.load();
                if (startedRef.current) v.play().catch(() => {});
              }
            }}
            muted
            loop
            playsInline
            preload="auto"
            poster={poster}
            aria-label="Reel de proyectos de Plasmar"
          >
            {webm ? (
              <source src={webm} type='video/webm; codecs="vp9"' />
            ) : null}
            <source src={src} type="video/mp4" />
          </video>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className="reel-dialog"
        aria-label="Reel de proyectos"
        onClose={() => {
          dialogOpenRef.current = false;
          fullRef.current?.pause();
          if (startedRef.current && visibleRef.current)
            previewRef.current?.play().catch(() => {});
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <video
          ref={fullRef}
          controls
          playsInline
          preload="none"
          poster={poster}
        >
          {webm ? <source src={webm} type='video/webm; codecs="vp9"' /> : null}
          <source src={src} type="video/mp4" />
        </video>
        <button type="button" onClick={close} aria-label="Cerrar reel">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </button>
      </dialog>
    </>
  );
}
