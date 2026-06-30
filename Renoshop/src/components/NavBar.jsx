import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaTwitter,
  FaHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoMailSharp, IoSearch } from "react-icons/io5";
import { IoIosCart } from "react-icons/io";

import "./NavBar.css";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const NavBar = ({ searchTerm, setSearchTerm }) => {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  // Total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav>
      {/* Top Bar */}
      <div className="topWala w-100 bg-black">
        <div className="container py-2">
          <div className="row text-light align-items-center">
            <div className="col-lg-6 d-flex gap-3">
              <div className="border-end pe-3">
                <FaPhoneAlt /> +1 123 456 789
              </div>

              <div>
                <IoMailSharp /> info@company.com
              </div>
            </div>

            <div className="col-lg-6 d-flex justify-content-end gap-3">
              <FaFacebook className="fs-5 social-icon" />
              <FaTwitter className="fs-5 social-icon" />
              <FaInstagram className="fs-5 social-icon" />
              <FaLinkedin className="fs-5 social-icon" />
              <FaGithub className="fs-5 social-icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-lg-5 py-3">
        <div className="container-fluid">
          {/* Logo */}
          <Link
            className="navbar-brand text-success fw-bold fs-2"
            to="/"
          >
            RenoshopBee
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div
            className="collapse navbar-collapse"
            id="navbarText"
          >
            {/* Menu */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/"
                >
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/men"
                >
                  Men
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/women"
                >
                  Women
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/kids"
                >
                  Kids
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/jewellery"
                >
                  Jewellery
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/accessories"
                >
                  Accessories
                </Link>
              </li>
            </ul>

            {/* Right Side */}
            <div className="d-flex align-items-center gap-4">
              {/* Search */}
              <div
                className="position-relative"
                style={{ minWidth: "250px" }}
              >
                <input
                  type="text"
                  className="form-control pe-5"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  style={{
                    borderRadius: "25px",
                  }}
                />

                <IoSearch
                  className="position-absolute top-50 end-0 translate-middle-y me-3"
                  style={{
                    color: "#666",
                    fontSize: "18px",
                  }}
                />
              </div>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="text-dark text-decoration-none"
              >
                <div className="position-relative">
                  <FaHeart
                    className="fs-4 text-danger"
                    style={{
                      cursor: "pointer",
                    }}
                  />

                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {wishlistItems.length}
                  </span>
                </div>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="text-dark text-decoration-none"
              >
                <div className="position-relative">
                  <IoIosCart
                    className="fs-2"
                    style={{
                      cursor: "pointer",
                    }}
                  />

                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                    {cartCount}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;