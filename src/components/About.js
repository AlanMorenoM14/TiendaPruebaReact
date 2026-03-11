import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="about__grid">
          <div className="about__image-col">
            <div className="about__image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=800&fit=crop"
                alt="Gym lifestyle"
                className="about__image"
                loading="lazy"
              />
              <div className="about__image-accent"></div>
            </div>
          </div>
          <div className="about__text-col">
            <p className="section-subtitle">SOBRE NOSOTROS</p>
            <h2 className="section-title">
              MÁS QUE ROPA,<br />
              <span className="accent">UN ESTILO DE VIDA.</span>
            </h2>
            <p className="about__text">
              En <strong>BEAST MODE</strong> creemos que la ropa que usas en el gym
              refleja tu mentalidad. No somos solo una marca de camisetas — somos una
              comunidad de personas que entrenan con pasión y viven con actitud.
            </p>
            <p className="about__text">
              Cada pieza está diseñada en Colombia con materiales premium, pensada
              para resistir los entrenamientos más intensos sin perder el estilo.
              Desde oversized hasta compression, tenemos lo que necesitas para
              dominar el gym.
            </p>
            <div className="about__features">
              <div className="about__feature">
                <span className="about__feature-icon">🇨🇴</span>
                <div>
                  <h4>Hecho en Colombia</h4>
                  <p>Producción local con calidad internacional</p>
                </div>
              </div>
              <div className="about__feature">
                <span className="about__feature-icon">💪</span>
                <div>
                  <h4>Diseñado para el Gym</h4>
                  <p>Materiales que resisten tu entrenamiento</p>
                </div>
              </div>
              <div className="about__feature">
                <span className="about__feature-icon">🔥</span>
                <div>
                  <h4>Estilo Agresivo</h4>
                  <p>Diseños únicos que imponen respeto</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

