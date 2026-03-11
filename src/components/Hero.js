import React from "react";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <p className="hero__subtitle">STREETWEAR × FITNESS</p>
        <h1 className="hero__title">
          NO LIMITS.<br />
          <span className="accent">NO EXCUSES.</span>
        </h1>
        <p className="hero__description">
          Camisetas de gym diseñadas para quienes entrenan sin piedad.
          Estilo agresivo, calidad premium. Hecho en Colombia 🇨🇴
        </p>
        <div className="hero__actions">
          <a href="#products" className="btn btn--primary">VER COLECCIÓN</a>
          <a href="#about" className="btn btn--outline">CONOCER MÁS</a>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">500+</span>
            <span className="hero__stat-label">Clientes felices</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">50+</span>
            <span className="hero__stat-label">Diseños únicos</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">4.9★</span>
            <span className="hero__stat-label">Calificación</span>
          </div>
        </div>
      </div>
      <div className="hero__scroll-indicator">
        <span>SCROLL</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}

export default Hero;

