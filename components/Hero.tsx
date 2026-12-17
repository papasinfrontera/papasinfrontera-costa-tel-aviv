"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mediaPreview, mediaSrcSet } from "@/data/media";
import { heroSlides } from "@/data/site";
import { DetailModal } from "@/components/DetailModal";

const AUTOPLAY_MS = 7000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [firstLoaded,setFirstLoaded]=useState(false);
  const [visualActive,setVisualActive]=useState(0);
  const loaded=useRef(new Set<number>());
  const [visited,setVisited]=useState<number[]>([0]);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    const target=(index + heroSlides.length) % heroSlides.length;
    setVisited(old=>old.includes(target)?old:[...old,target]);
    setActive(target);
    if(loaded.current.has(target))setVisualActive(target);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => { if (media.matches) setAutoplay(false); };
    respectMotion();
    media.addEventListener("change", respectMotion);
    return () => media.removeEventListener("change", respectMotion);
  }, []);

  useEffect(() => {
    if (!firstLoaded || !autoplay || drawerOpen) return;
    const timer = window.setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [active, goTo, drawerOpen, firstLoaded, autoplay]);

  useEffect(()=>{if(!firstLoaded)return;const next=(active+1)%heroSlides.length;const timer=window.setTimeout(()=>setVisited(old=>old.includes(next)?old:[...old,next]),180);return ()=>window.clearTimeout(timer);},[firstLoaded,active]);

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
        {heroSlides.map((item,index)=>{
          if(!visited.includes(index))return null;
          return <div key={item.image} className={`hero-photo ${index===visualActive?"is-active":""}`}><img src={mediaPreview(item.image,1280)} srcSet={mediaSrcSet(item.image)} sizes="100vw" alt="" loading="eager" decoding={index===0?"auto":"async"} fetchPriority={index===0?"high":index===active?"auto":"low"} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:item.position}} onLoad={()=>{loaded.current.add(index);if(index===0)setFirstLoaded(true);if(index===active)setVisualActive(index)}} onError={event=>{const el=event.currentTarget;if(!el.dataset.localFallback){el.dataset.localFallback="1";el.srcset=mediaSrcSet(item.image,true)??"";el.src=mediaPreview(item.image,1280,true);}else if(index===0)setFirstLoaded(true);}}/></div>;
        })}
      </div>


      <div className="hero-content">
        <p className="hero-eyebrow">{slide.eyebrow}</p>

        <div className="hero-title-wrap" aria-live={autoplay ? "off" : "polite"}>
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
        <button type="button" className="hero-autoplay-toggle" aria-label={autoplay ? "Pausar carrusel automático" : "Activar carrusel automático"} title={autoplay ? "Pausar carrusel" : "Activar carrusel"} onClick={() => setAutoplay(value => !value)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{autoplay ? <><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></> : <path d="M8 5v14l12-7z"/>}</svg>
        </button>
      </div>

      <DetailModal section="01 · VISIÓN"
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
      </DetailModal>
    </section>
  );
}
