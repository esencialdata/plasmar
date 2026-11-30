"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type VideoLoopProps = {
  src?: string;
  poster: string;
  alt: string;
  mode?: "viewport" | "eager";
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
  accentColor?: string;
  className?: string;
  mediaClassName?: string;
};

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function VideoLoop({
  src,
  poster,
  alt,
  mode = "viewport",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  fallbackLabel,
  accentColor,
  className = "",
  mediaClassName = "",
}: VideoLoopProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const hasValidVideo = Boolean(src && src.trim().length > 0) && !videoFailed;
  const shouldRenderVideo = hasValidVideo && !prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !shouldRenderVideo) {
      if (video) {
        video.pause();
      }
      return;
    }

    if (mode === "eager") {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Silencia restricciones de autoplay del navegador y conserva el poster
        });
      }
      return () => {
        video.pause();
      };
    }

    if (!container || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      {
        threshold: 0.25,
        rootMargin: "80px 0px",
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [mode, shouldRenderVideo, src]);

  const positionClass = /\b(absolute|fixed|sticky)\b/.test(className)
    ? ""
    : "relative";

  return (
    <div
      ref={containerRef}
      className={`${positionClass} overflow-hidden bg-[#191816] ${className}`.trim()}
    >
      {shouldRenderVideo ? (
        <video
          ref={videoRef}
          src={src}
          poster={posterFailed ? undefined : poster}
          autoPlay={mode === "eager"}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onError={() => setVideoFailed(true)}
          className={`h-full w-full object-cover ${mediaClassName}`.trim()}
        />
      ) : !posterFailed && poster ? (
        <Image
          src={poster}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized
          onError={() => setPosterFailed(true)}
          className={`object-cover ${mediaClassName}`.trim()}
        />
      ) : (
        <div
          aria-label={alt}
          role="img"
          className={`flex h-full w-full flex-col justify-between p-6 text-paper/70 ${mediaClassName}`.trim()}
          style={{
            backgroundColor: "#191816",
            borderTop: accentColor ? `2px solid ${accentColor}` : undefined,
          }}
        >
          <span className="text-[11px] tracking-[0.14em] text-paper/35 uppercase">
            Plasmar · Archivo
          </span>
          {fallbackLabel ? (
            <span className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-paper/85">
              {fallbackLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
