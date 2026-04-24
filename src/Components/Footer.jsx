import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { NavLink } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

const Footer = () => {

  return (
    <footer className="footer-sec">
      <div className="container footer-wrapper">
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <ul>
              <li>
                <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/about-us" className={({ isActive }) => isActive ? "active" : ""}>
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/back-pain" className={({ isActive }) => isActive ? "active" : ""}>
                  Services
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact-us" className={({ isActive }) => isActive ? "active" : ""}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Business Hours</h3>
          <p>Monday 9 AM - 5:30 PM</p>
          <p>Tuesday 9 AM - 12 PM</p>
          <p>Wednesday 9 AM - 5:30 PM</p>
          <p>Thursday 2 PM - 5:30 PM</p>
          <p>Friday 9 AM - 5 PM</p>

          <div className="social-icons">
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faYoutube} />
            <FontAwesomeIcon icon={faLinkedinIn} />
            <FontAwesomeIcon icon={faInstagram} />
          </div>
        </div>

        <div className="footer-col map-col">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3317.1136701533687!2d-111.9918345!3d33.75772839999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b7baccfc76a13%3A0xd8251fbb24879410!2s29834%20N%20Cave%20Creek%20Rd%20APT%20142%2C%20Cave%20Creek%2C%20AZ%2085331%2C%20USA!5e0!3m2!1sen!2s!4v1776206250169!5m2!1sen!2s"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="footer-bottom">
        <p>©2026 Tatum Chiropractic and Wellness</p>
        <p>   <NavLink to="/privacy-policy" style={{textDecoration: "none", color: "#fff"}}>
          Privacy Policy
        </NavLink> | Web Design, Digital Marketing & SEO By Adit</p>
      </div>
    </footer>
  );
};

export default Footer;