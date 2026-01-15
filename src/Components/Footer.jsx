import React from "react";
import "../Components/Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-about">
          <h2>Islam 360</h2>
          <p>
            Islam 360 is a complete Islamic app providing Quran, Hadith,
            Prayer timings, and Islamic guidance for Muslims.
          </p>
        </div>

        {/* Middle */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Learn Quran</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Islam 360. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
