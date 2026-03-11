import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer__grid">
          <div className="footer__brand">
            <h3 className="navbar__logo-text">
              🔥 BEAST<span className="accent">MODE</span>
            </h3>
            <p>Streetwear × Fitness. Hecho en Colombia con actitud.</p>
          </div>
          <div className="footer__col">
            <h4>Tienda</h4>
            <a href="#products">Oversized</a>
            <a href="#products">Stringer</a>
            <a href="#products">Compression</a>
            <a href="#products">Tank Tops</a>
          </div>
          <div className="footer__col">
            <h4>Empresa</h4>
            <a href="#about">Sobre Nosotros</a>
            <a href="#contact">Contacto</a>
            <a href="#products">Colección</a>
          </div>
          <div className="footer__col">
            <h4>Legal</h4>
            <a href="#hero">Términos y condiciones</a>
            <a href="#hero">Política de privacidad</a>
            <a href="#hero">Devoluciones</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© 2026 BEAST MODE. Todos los derechos reservados.</p>
          <p className="footer__note">
            Este es un sitio de demostración. Las imágenes y datos son de ejemplo.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

