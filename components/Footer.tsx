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
          <a href="#reality">03 Realidad</a>
          <a href="#community">04 Comunidad</a>
        </div>

        <div>
          <h3>IMPACTO</h3>
          <a href="#coalition">05 Coalición Humanitaria</a>
          <a href="#feasibility">06 Factibilidad</a>
          <a href="#venezuela-renace">07 Venezuela Renace</a>
          <a href="#invitation">08 Invitación</a>
        </div>

        <div>
          <h3>EXPLORAR</h3>
          <button type="button">Faro-Museo</button>
          <button type="button">Plan Maestro</button>
          <button type="button">Transparencia</button>
          <button type="button">Documentos</button>
        </div>

        <div className="footer-coalition">
          <h3>COALICIÓN HUMANITARIA</h3>
          <p>Gran articulador de voluntades.</p>
          <a href="#coalition">CONOCER LA COALICIÓN →</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© Costa Tel Aviv</span>
        <nav aria-label="Enlaces institucionales">
          <button type="button">Contacto</button>
          <button type="button">Privacidad</button>
          <button type="button">Aviso legal</button>
        </nav>
      </div>
    </footer>
  );
}
