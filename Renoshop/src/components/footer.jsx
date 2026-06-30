import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <h2 className="footer-logo">
              Renoshop<span>Bee</span>
            </h2>

            <p className="footer-description">
              Discover premium fashion, accessories,
              jewellery, and lifestyle products at
              unbeatable prices.
            </p>

            <div className="footer-social">
              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>

              <a href="#">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">
              Quick Links
            </h5>

            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/category/Men">Men</Link>
              </li>

              <li>
                <Link to="/category/Women">Women</Link>
              </li>

              <li>
                <Link to="/category/Kids">Kids</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">
              Categories
            </h5>

            <ul className="footer-links">
              <li>
                <Link to="/category/Jewellery">
                  Jewellery
                </Link>
              </li>

              <li>
                <Link to="/category/Accessories">
                  Accessories
                </Link>
              </li>

              <li>
                <Link to="/wishlist">
                  Wishlist
                </Link>
              </li>

              <li>
                <Link to="/cart">Cart</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">
              Newsletter
            </h5>

            <p className="footer-text">
              Subscribe to receive updates, offers,
              and new arrivals.
            </p>

            <div className="newsletter-box">
              <input
                type="email"
                placeholder="Your Email"
              />

              <button>Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} RenoshopBee.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;