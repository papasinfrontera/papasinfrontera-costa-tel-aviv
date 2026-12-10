"use client";

import { useEffect, useRef, useState } from "react";
import { SideMenu } from "@/components/SideMenu";
import { useInstitutionalIdentity } from "@/components/InstitutionalIdentity";
import styles from "./HeaderMotion.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const openIdentity = useInstitutionalIdentity();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const names = Array.from(header.querySelectorAll<HTMLElement>("[data-motion-name]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const measure = () => {
      for (const name of names) {
        const [first, second] = Array.from(name.children) as HTMLElement[];
        name.style.setProperty("--first-width", first.offsetWidth + "px");
        name.style.setProperty("--second-width", second.offsetWidth + "px");
      }
    };
    const update = () => {
      frame = 0;
      const t = reduced.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / 180));
      const p = t * t * (3 - 2 * t);
      header.style.setProperty("--motion", String(p));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = () => { measure(); schedule(); };
    const observer = new ResizeObserver(measure);
    for (const name of names) for (const word of Array.from(name.children)) observer.observe(word);
    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <>
      <header ref={headerRef} className={"site-header "+styles.header}>
        <a href="#vision" className={styles.brand+" "+styles.project} data-motion-name="project" aria-label="Costa Tel Aviv, inicio">
          <span>COSTA</span><span>TEL AVIV</span>
        </a>
        <a href="#identidad-institucional" className={styles.brand+" "+styles.coalition} data-motion-name="coalition"
          aria-label="Coalición Humanitaria, identidad institucional" aria-haspopup="dialog" aria-controls="identidad-institucional"
          onClick={e=>{if(openIdentity){e.preventDefault();openIdentity(e.currentTarget);}}}>
          <span>COALICIÓN</span><span>HUMANITARIA</span>
        </a>
        <button type="button" className={"menu-trigger "+styles.menu} aria-label="Abrir menú"
          aria-expanded={menuOpen} aria-controls="navigation-menu" aria-haspopup="dialog" onClick={()=>setMenuOpen(true)}>
          <span /><span /><span />
        </button>
      </header>
      <SideMenu open={menuOpen} onClose={()=>setMenuOpen(false)} />
    </>
  );
}
