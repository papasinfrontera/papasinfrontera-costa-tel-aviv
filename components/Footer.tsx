"use client";

import { useState, type ReactNode } from "react";
import { InstitutionalNoticeFooter } from "@/components/InstitutionalNotice";
import { menuItems } from "@/data/site";
import { IdentityLink } from "@/components/InstitutionalIdentity";
import styles from "./Footer.module.css";

function FooterLinkGroup({title, id, children}: {title:string; id:string; children:ReactNode}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={styles.linkGroup}>
      <h3 className={styles.groupHeading}>{title}</h3>
      <button className={styles.groupToggle} type="button" aria-expanded={expanded} aria-controls={id} onClick={()=>setExpanded(!expanded)}>
        {title}<span aria-hidden="true">{expanded?"−":"+"}</span>
      </button>
      <div className={styles.linkList} id={id} data-expanded={expanded}>{children}</div>
    </div>
  );
}

export function Footer() {
  const open = (target: string, index: number, view = 0) => window.dispatchEvent(new CustomEvent("cta-footer-navigation", {detail:{target,index,view}}));
  return (
    <footer id="closing" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.hero}>
          <p className={styles.sectionIndex}>10 / CIERRE</p>
          <div className={styles.lockup}>
            <img className={styles.logo} src="/hero/costa-tel-aviv-community-logo.webp" alt="Costa Tel Aviv — Comunidad de Luz, Fe y Esperanza, La Guaira, Venezuela" width={1254} height={1254} loading="lazy" decoding="async" />
            <h2><span>MUCHAS VOLUNTADES.</span><span>UN MISMO PROPÓSITO.</span></h2>
          </div>
          <div className={styles.brandRow}>
            <div className={styles.brand}>
              <strong>COSTA TEL AVIV</strong>
              <span>Comunidad de Luz, Fe y Esperanza.</span>
              <small>La Guaira · Venezuela</small>
            </div>
            <a href="#invitation" className={styles.primaryCta} data-volunteer-cta="footer" aria-haspopup="dialog" aria-controls="volunteer-dialog">
              CONSTRUYAMOS ESTA VISIÓN JUNTOS →
            </a>
          </div>
        </div>

        <nav className={styles.columns} aria-label="Navegación de cierre">
          <FooterLinkGroup title="01 / NAVEGACIÓN" id="footer-sections">
            {menuItems.map(([number,label,id])=><a key={id} href={"#"+id}>{number} · {label}</a>)}
          </FooterLinkGroup>
          <FooterLinkGroup title="02 / EXPLORAR EL PROYECTO" id="footer-explorers">
            {[
              [0,0,"Ubicación y entorno"],[1,1,"Master Plan General"],[1,2,"Etapas de desarrollo"],[7,0,"Galería de fotografías reales"],[2,0,"Geología y suelo"],[9,0,"Infraestructura y servicios"],[8,0,"Equipamiento urbano"]
            ].map(([index,view,label])=><button key={String(label)} type="button" aria-haspopup="dialog" onClick={()=>open("project",Number(index),Number(view))}>{label}</button>)}
            <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",3)}>Factibilidad financiera</button>
            <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",4)}>Cronograma de ejecución</button>
          </FooterLinkGroup>
          <div className={styles.institution}>
            <h3>03 / EMPRESA PROMOTORA</h3>
            <strong>Complejo Habitacional Costalinda 2007, C.A.</strong>
            <p>Desarrollo y promoción inmobiliaria.</p>
            <button className={styles.emphasis} type="button" aria-haspopup="dialog" onClick={()=>open("project",-1)}>CONOCER LA EMPRESA ↗</button>
          </div>
          <div className={styles.institution}>
            <h3>04 / COALICIÓN HUMANITARIA</h3>
            <p>Gran articulador de voluntades.</p>
            <IdentityLink variant="footer" />
            <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",6)}>Transparencia y trazabilidad</button>
            <div className={styles.allies}>
              <span>Organizaciones de referencia</span>
              <div className={styles.alliesLinks}>
                <a href="https://zakaworld.org" target="_blank" rel="noopener noreferrer" aria-label="ZAKA (abre en una nueva pestaña)">ZAKA <span aria-hidden="true">↗</span></a>
                <a href="https://nicolemischel.org/#nexos" target="_blank" rel="noopener noreferrer" aria-label="NEXOS (abre en una nueva pestaña)">NEXOS <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <button className={styles.emphasis} type="button" aria-haspopup="dialog" data-volunteer-cta="footer-join" aria-controls="volunteer-dialog">QUIERO SER PARTE →</button>
          </div>
        </nav>

        <div className={styles.legal}><InstitutionalNoticeFooter /></div>
        <div className={styles.bottom}>
          <span>© Costa Tel Aviv</span>
          <nav aria-label="Enlaces institucionales"><a href="#technology-lab">Technology Lab</a></nav>
        </div>
      </div>
    </footer>
  );
}
