import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../src/HeaderFooter.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      <div className="logo">Touchies</div>

      <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
        <a href="/">Home</a>
        <a href="#news">News</a>
        <a href="#events">Events</a>
        <a href="#leagues">Leagues</a>
      </nav>

      {/* Hamburger Menu */}
      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
}

export default Header;
