import { InstitutionalNoticeFooter } from "@/components/InstitutionalNotice";
import { IdentityLink } from "@/components/InstitutionalIdentity";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-hero">
        <p className="section-index">CIERRE</p>
        <h2>
          <span>MUCHAS VOLUNTADES.</span>
          <span>UN MISMO PROPÓSITO.</span>
        </h2>

        <div className="footer-brand">
          <strong>COSTA TEL AVIV</strong>
          <span>Comunidad de Luz, Fe y Esperanza.</span>
          <small>La Guaira · Venezuela</small>
        </div>

        <a href="#invitation" className="footer-primary-cta">
          CONSTRUYAMOS ESTA VISIÓN JUNTOS →
        </a>
      </div>

      <div className="footer-columns">
        <div>
          <h3>PROYECTO</h3>
          <a href="#vision">01 Visión</a>
          <a href="#purpose">02 Propósito</a>
          <a href="#reality">03 Proyecto</a>
          <a href="#community">04 Comunidad</a>
        </div>

        <div>
          <h3>IMPACTO</h3>
          <a href="#coalition">05 Coalición Humanitaria</a>
          <a href="#feasibility">06 Trazabilidad</a>
          <a href="#venezuela-renace">07 Articulación Institucional</a>
          <a href="#invitation">08 Invitación</a>
        </div>

        <div>
          <h3>EXPLORAR</h3>
          <a href="#community">Faro-Museo</a>
          <button type="button" disabled title="Pendiente de publicación">Plan Maestro · Próximamente</button>
          <a href="#traceability">Transparencia</a>
          <button type="button" disabled title="Pendiente de publicación">Documentos · Próximamente</button>
        </div>

        <div className="footer-coalition">
          <h3>COALICIÓN HUMANITARIA</h3>
          <p>Gran articulador de voluntades.</p>
          <a href="#coalition">CONOCER LA COALICIÓN →</a>
          <IdentityLink variant="footer" />
        </div>
      </div>

      <InstitutionalNoticeFooter />
      <div className="footer-bottom">
        <span>© Costa Tel Aviv</span>
        <nav aria-label="Enlaces institucionales">
          <a href="#participate">Participación</a>
          <a href="#technology-lab">Technology Lab</a>
          <button type="button" disabled title="Pendiente de publicación">Privacidad · Próximamente</button>
          <button type="button" disabled title="Pendiente de publicación">Aviso legal · Próximamente</button>
        </nav>
      </div>
    </footer>
  );
}
