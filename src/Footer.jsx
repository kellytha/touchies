import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "../src/HeaderFooter.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="social-icons">
        <a href="https://facebook.com" aria-label="Facebook">
          <FaFacebookF />
        </a>
        <a href="https://twitter.com" aria-label="Twitter">
          <FaTwitter />
        </a>
        <a href="https://instagram.com" aria-label="Instagram">
          <FaInstagram />
        </a>
      </div>
      <p>© {new Date().getFullYear()} Touchies. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
