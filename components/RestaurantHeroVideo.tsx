"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video de portada.
 * - Móvil (≤767 px): versión vertical de 720 px (~1,9 MB). Escritorio: 1280 px (~3,7 MB). Antes: 12,9 MB para todos.
 * - Con "reducir movimiento" no se reproduce solo: queda la imagen fija (póster).
 * - Botón para pausar (WCAG 2.2.2: todo movimiento de más de 5 s debe poder detenerse).
 */
export function RestaurantHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause(); // el evento onPause actualiza el botón
      return;
    }
    video.play().catch(() => video.pause());
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section className="gloria-hero" aria-label="QuinuaQ Restaurante">
      <div className="gloria-hero-inner">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/hero-quinuaq-poster.webp"
          disablePictureInPicture
          disableRemotePlayback
          className="gloria-hero-video"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          aria-hidden="true"
        >
          <source src="/videos/hero-quinuaq-movil.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero-quinuaq-1280.mp4" type="video/mp4" />
        </video>

        <div className="gloria-hero-scrim" aria-hidden="true" />

        <div className="gloria-hero-content">
          <h1 className="gloria-hero-title">QUINUAQ RESTAURANTE</h1>
          <p className="gloria-hero-sub">restaurante campestre en Quinua, Ayacucho</p>
          <a href="#reservas" className="gloria-hero-btn">
            RESERVA TU MESA
          </a>
        </div>

        <button type="button" className="hero-video-toggle" onClick={toggle} aria-pressed={paused}>
          {paused ? "Reproducir video" : "Pausar video"}
        </button>
      </div>
    </section>
  );
}
