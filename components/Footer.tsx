"use client";

import { InstitutionalNoticeFooter } from "@/components/InstitutionalNotice";
import { menuItems } from "@/data/site";
import { IdentityLink } from "@/components/InstitutionalIdentity";

export function Footer() {
  const open = (target: string, index: number, view = 0) => window.dispatchEvent(new CustomEvent("cta-footer-navigation", {detail:{target,index,view}}));
  return (
    <footer id="closing" className="site-footer">
      <div className="footer-hero">
        <p className="section-index">10 / CIERRE</p>
        <div className="footer-closing-lockup">
          <img className="footer-community-logo" src="/hero/costa-tel-aviv-community-logo.webp" alt="Costa Tel Aviv — Comunidad de Luz, Fe y Esperanza, La Guaira, Venezuela" width={1254} height={1254} loading="lazy" decoding="async" />
          <h2>
            <span>MUCHAS VOLUNTADES.</span>
            <span>UN MISMO PROPÓSITO.</span>
          </h2>
        </div>

        <div className="footer-brand">
          <strong>COSTA TEL AVIV</strong>
          <span>Comunidad de Luz, Fe y Esperanza.</span>
          <small>La Guaira · Venezuela</small>
        </div>

        <a href="#invitation" className="footer-primary-cta" data-volunteer-cta="footer" aria-haspopup="dialog" aria-controls="volunteer-dialog">
          CONSTRUYAMOS ESTA VISIÓN JUNTOS →
        </a>
      </div>

      <div className="footer-columns footer-navigation" aria-label="Navegación de cierre">
        <div>
          <h3>01 / NAVEGACIÓN</h3>
          {menuItems.map(([number,label,id])=><a key={id} href={"#"+id}>{number} · {label}</a>)}
        </div>
        <div>
          <h3>02 / EXPLORAR EL PROYECTO</h3>
          {[
            [0,0,"Ubicación y entorno"],[1,1,"Master Plan General"],[1,2,"Etapas de desarrollo"],[7,0,"Galería de fotografías reales"],[2,0,"Geología y suelo"],[9,0,"Infraestructura y servicios"],[8,0,"Equipamiento urbano"]
          ].map(([index,view,label])=><button key={String(label)} type="button" aria-haspopup="dialog" onClick={()=>open("project",Number(index),Number(view))}>{label}</button>)}
          <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",3)}>Factibilidad financiera</button>
          <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",4)}>Cronograma de ejecución</button>
        </div>
        <div className="footer-promoter">
          <h3>03 / EMPRESA PROMOTORA</h3>
          <strong>Complejo Habitacional Costalinda 2007, C.A.</strong>
          <p>Desarrollo y promoción inmobiliaria.</p>
          <button className="footer-emphasis" type="button" aria-haspopup="dialog" onClick={()=>open("project",-1)}>CONOCER LA EMPRESA ↗</button>
        </div>
        <div className="footer-coalition">
          <h3>04 / COALICIÓN HUMANITARIA</h3>
          <p>Gran articulador de voluntades.</p>
          <IdentityLink variant="footer" />
          <button type="button" aria-haspopup="dialog" onClick={()=>open("finance",6)}>Transparencia y trazabilidad</button>
          <button className="footer-emphasis" type="button" aria-haspopup="dialog" data-volunteer-cta="footer-join" aria-controls="volunteer-dialog">QUIERO SER PARTE →</button>
        </div>
      </div>

      <InstitutionalNoticeFooter />
      <div className="footer-bottom">
        <span>© Costa Tel Aviv</span>
        <nav aria-label="Enlaces institucionales">
          
          <a href="#technology-lab">Technology Lab</a>
        </nav>
      </div>
    </footer>
  );
}
