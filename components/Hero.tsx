"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/site";
import { DetailDrawer } from "@/components/DetailDrawer";

const AUTOPLAY_MS = 7000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActive((index + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [active, goTo]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const distance = end - touchStart.current;
    if (Math.abs(distance) > 48) goTo(active + (distance < 0 ? 1 : -1));
    touchStart.current = null;
  };

  const slide = heroSlides[active];

  const handleCta = () => {
    if (active === 0) {
      goTo(1);
      return;
    }
    setDrawerOpen(true);
  };

  return (
    <section
      id="vision"
      className={`hero hero--${slide.tone}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Presentación Costa Tel Aviv"
    >
      <div className="hero-visual" aria-hidden="true">
        {heroSlides.map((item, index) => (
          <div
            key={item.image}
            className={`hero-photo ${index === active ? "is-active" : ""}`}
            style={{
              backgroundImage: `url("${item.image}")`,
              backgroundPosition: item.position,
            }}
          />
        ))}
      </div>

      <div className={`hero-overlay ${active === 0 ? "hero-overlay--clean" : ""}`} />

      <div className="hero-content">
        <p className="hero-eyebrow">{slide.eyebrow}</p>

        <div className="hero-title-wrap" aria-live="polite">
          {slide.title.map((line) => (
            <h1 className="hero-title" key={line}>
              {line}
            </h1>
          ))}
        </div>

        {slide.body && (
          <div className="hero-body">
            {slide.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        )}

        <button className="hero-cta" onClick={handleCta}>
          {slide.cta} <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="hero-progress" aria-label={`Escena ${active + 1} de ${heroSlides.length}`}>
        <span>{String(active + 1).padStart(2, "0")}</span>
        <div className="hero-progress-line">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={index === active ? "is-active" : ""}
              onClick={() => goTo(index)}
              aria-label={`Ir a escena ${index + 1}`}
            />
          ))}
        </div>
        <span>{String(heroSlides.length).padStart(2, "0")}</span>
      </div>

      <DetailDrawer
        open={drawerOpen}
        title={active === 1 ? "Nuestra razón de ser" : active === 3 ? "Coalición Humanitaria" : "Propósito"}
        onClose={() => setDrawerOpen(false)}
      >
        {active === 1 && (
          <p>
            La filosofía humanitaria parte de una idea sencilla: las diferencias no deben impedir
            que distintas voluntades se unan cuando existe una necesidad humana real.
          </p>
        )}
        {active === 2 && (
          <p>
            Costa Tel Aviv propone una comunidad para vivir, crecer y permanecer en La Guaira,
            integrando vivienda, arraigo y oportunidades.
          </p>
        )}
        {active === 3 && (
          <p>
            Coalición Humanitaria se presenta como gran articulador de voluntades, conectando
            capacidades, conocimiento y cooperación alrededor de un propósito común.
          </p>
        )}
      </DetailDrawer>
    </section>
  );
}
