import React, { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container">
        <a href="#hero" className="navbar__logo" onClick={handleClick}>
          <span className="navbar__logo-icon">🔥</span>
          <span className="navbar__logo-text">BEAST<span className="accent">MODE</span></span>
        </a>

        <button
          className={`navbar__hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          <li><a href="#products" onClick={handleClick}>Productos</a></li>
          <li><a href="#about" onClick={handleClick}>Nosotros</a></li>
          <li><a href="#contact" onClick={handleClick}>Contacto</a></li>
          <li>
            <a href="#products" className="navbar__cta" onClick={handleClick}>
              COMPRAR AHORA
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

