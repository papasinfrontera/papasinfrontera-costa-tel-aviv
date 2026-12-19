"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mediaPreview, mediaSrcSet } from "@/data/media";
import { heroSlides } from "@/data/site";
import { DetailModal } from "@/components/DetailModal";
import { MasterModal } from "@/components/MasterModal";
import { createPortal } from "react-dom";

const AUTOPLAY_MS = 4000;
const labModules = [
  { title: "Family First", description: "Ruta de acceso a la vivienda: elegibilidad, subsidios, crédito y propiedad." },
  { title: "Trust & Blockchain", description: "Registro verificable de aportes, asignaciones y evidencias." },
  { title: "Smart Finance", description: "Coordinación de financiación y desembolsos por entidades autorizadas." },
  { title: "Digital Construction (BIM)", description: "Diseño, cronograma 4D, presupuesto 5D y control documental. Integración propuesta con Autodesk." },
  { title: "Humanitarian AI", description: "Consultas autorizadas, análisis y alertas con supervisión humana." },
  { title: "Proof of Impact", description: "Medición del impacto social. Alcance previsto: 1.000 viviendas familiares y 5.000 personas estimadas; no son entregas realizadas." },
];
const explorerModules = [...labModules, { title: "Coalición Humanitaria — Ecosistema 360°" }];
const labAsset = (i: number) => i === labModules.length ? "/hero/lab-explorer-coalition.webp" : "/hero/lab-explorer-0"+(i+1)+".webp";


export function Hero() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [labIndex,setLabIndex]=useState<number | null>(null);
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

  const selectScene = useCallback((index:number) => { setAutoplay(false); goTo(index); }, [goTo]);
  const openLab = (index:number) => { setAutoplay(false); setLabIndex(index); };
  // Block 09 uses this same Explorer; no duplicate modal or artwork.
  useEffect(() => {
    const handleLabRequest = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (!Number.isInteger(index) || index < 0 || index >= explorerModules.length) return;
      setAutoplay(false);
      setLabIndex(index);
    };
    window.addEventListener("cta-lab-explorer", handleLabRequest);
    return () => window.removeEventListener("cta-lab-explorer", handleLabRequest);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => { if (media.matches) setAutoplay(false); };
    respectMotion();
    media.addEventListener("change", respectMotion);
    return () => media.removeEventListener("change", respectMotion);
  }, []);

  useEffect(() => {
    if (!firstLoaded || !autoplay || drawerOpen || labIndex !== null) return;
    const timer = window.setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [active, goTo, drawerOpen, firstLoaded, autoplay, labIndex]);

  useEffect(()=>{if(!firstLoaded)return;const next=(active+1)%heroSlides.length;const timer=window.setTimeout(()=>setVisited(old=>old.includes(next)?old:[...old,next]),180);return ()=>window.clearTimeout(timer);},[firstLoaded,active]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const distance = end - touchStart.current;
    if (Math.abs(distance) > 48 && labIndex === null && !drawerOpen) selectScene(active + (distance < 0 ? 1 : -1));
    touchStart.current = null;
  };

  const slide = heroSlides[active];
  const isGraphic = active >= 4;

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
      className={`hero hero--${slide.tone}${isGraphic ? " hero--graphic" : ""}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Presentación Costa Tel Aviv"
    >
      <div className="hero-visual" aria-hidden="true">
        {heroSlides.map((item,index)=>{
          if(!visited.includes(index))return null;
          return <div key={item.image} className={`hero-photo ${index===visualActive&&index<4?"is-active":""}`}><img src={mediaPreview(item.image,1280)} srcSet={mediaSrcSet(item.image)} sizes="100vw" alt="" loading="eager" decoding={index===0?"auto":"async"} fetchPriority={index===0?"high":index===active?"auto":"low"} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:item.position}} onLoad={()=>{loaded.current.add(index);if(index===0)setFirstLoaded(true);if(index===active)setVisualActive(index)}} onError={event=>{const el=event.currentTarget;if(!el.dataset.localFallback){el.dataset.localFallback="1";el.srcset=mediaSrcSet(item.image,true)??"";el.src=mediaPreview(item.image,1280,true);}else if(index===0)setFirstLoaded(true);}}/></div>;
        })}
      </div>


      {!isGraphic && <div className="hero-content">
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
      </div>}

      {isGraphic && <div className="hero-graphic-stage">
        <div className="hero-graphic-frame">
          <img src={slide.image} alt={active===4 ? "Modelo operativo humanitario: Coalición, recursos, Lab, ejecución, acceso familiar e impacto." : "Humanitarian Technology Lab: seis capacidades integradas y visión global."} decoding="async" />
          {active===4 ? <button type="button" className="hero-graphic-link hero-graphic-lab-link" onClick={()=>selectScene(5)} aria-label="Explorar el Lab: ir a lámina 6" title="Explorar el Lab"/> :
          <>
            <button type="button" className="hero-graphic-link hero-graphic-coalition-link" onClick={()=>openLab(labModules.length)} aria-label="Coalición Humanitaria" title="Coalición Humanitaria"/>
            {labModules.map((m,i)=><button type="button" key={m.title} className="hero-graphic-link hero-graphic-module" style={{left:[16.7,26.9,37,46.4,55.4,65][i]+"%",width:[9.5,9.3,8.7,8.7,8.9,9.1][i]+"%"}} onClick={()=>openLab(i)} aria-label={"Explorar "+m.title} title={"Explorar "+m.title}/>)}
          </>}
        </div>
        <div className="hero-graphic-mobile-links">
          {active===4 ? <button onClick={()=>selectScene(5)}>Explorar el Lab →</button> : <><button onClick={()=>openLab(labModules.length)}>Coalición Humanitaria →</button>{labModules.map((m,i)=><button key={m.title} onClick={()=>openLab(i)}>{m.title} →</button>)}</>}
        </div>
      </div>}

      <div className="hero-progress" aria-label={`Escena ${active + 1} de ${heroSlides.length}`}>
        <button type="button" className="hero-nav-arrow" onClick={()=>selectScene(active-1)} aria-label="Lámina anterior" title="Anterior">‹</button>
        <span className="hero-scene-count">{String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}</span>
        <div className="hero-progress-line">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={index === active ? "is-active" : ""}
              onClick={() => selectScene(index)}
              aria-current={index===active ? "true" : undefined}
              aria-label={`Ir a lámina ${index + 1}: ${heroSlides[index].eyebrow}`}
              title={heroSlides[index].eyebrow}
            >{String(index+1).padStart(2,"0")}</button>
          ))}
        </div>
        <button type="button" className="hero-nav-arrow" onClick={()=>selectScene(active+1)} aria-label="Lámina siguiente" title="Siguiente">›</button>
        <button type="button" className="hero-autoplay-toggle" aria-label={autoplay ? "Pausar carrusel automático" : "Activar carrusel automático"} title={autoplay ? "Pausar carrusel" : "Activar carrusel"} onClick={() => setAutoplay(value => !value)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{autoplay ? <><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></> : <path d="M8 5v14l12-7z"/>}</svg>
        </button>
      </div>

      {labIndex !== null && typeof document !== "undefined" && createPortal(
        <MasterModal id="hero-lab-explorer" open={true} labelledBy="hero-lab-label"
          headerLabel={<span id="hero-lab-label">COSTA TEL AVIV / HUMANITARIAN TECHNOLOGY LAB</span>}
          onClose={()=>setLabIndex(null)} resetKey={labIndex}
          bodyClassName="hero-lab-modal-body"
          footer={labIndex >= 0 ? <div className="hero-explorer-nav">
            <button onClick={()=>setLabIndex((labIndex+explorerModules.length-1)%explorerModules.length)} aria-label="Módulo anterior">‹ Anterior</button>
            <button onClick={()=>setLabIndex(-1)}>Índice · {labIndex+1}/{explorerModules.length}</button>
            <button onClick={()=>setLabIndex((labIndex+1)%explorerModules.length)} aria-label="Módulo siguiente">Siguiente ›</button>
          </div> : undefined}
        >
          {labIndex === -1 ? <div className="hero-explorer-index">{explorerModules.map((m,i)=><button key={m.title} onClick={()=>setLabIndex(i)}>{String(i+1).padStart(2,"0")} · {m.title}</button>)}</div> :
            <div className="hero-lab-art">
              <img key={labIndex} src={labAsset(labIndex)} alt={"Maqueta conceptual de "+explorerModules[labIndex].title} decoding="async"/>
              <p className="hero-lab-disclaimer">Propuesta conceptual de Humanitarian Lab, de carácter ilustrativo, sin resultados ni operaciones reales. Su desarrollo requiere evaluación, aprobación y coordinación con la Coalición Humanitaria.</p>
            </div>}
        </MasterModal>, document.body)}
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
