import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaRegStar,
  FaShoppingCart,
  FaHeart,
} from "react-icons/fa";

import products from "../data/products";
import "./FeaturedProducts.css";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const FeaturedProducts = ({ searchTerm }) => {
  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } =
    useWishlist();

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [sortOption, setSortOption] =
    useState("default");

  // Categories
  const categories = [
    "All",
    ...new Set(
      products.map((item) => item.category)
    ),
  ];

  // Filter + Search
  let filteredProducts = products.filter(
    (product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
          selectedCategory;

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            searchTerm?.toLowerCase() || ""
          ) ||
        product.brand
          .toLowerCase()
          .includes(
            searchTerm?.toLowerCase() || ""
          ) ||
        product.category
          .toLowerCase()
          .includes(
            searchTerm?.toLowerCase() || ""
          );

      return (
        matchesCategory && matchesSearch
      );
    }
  );

  // Sorting
  switch (sortOption) {
    case "low-high":
      filteredProducts.sort(
        (a, b) => a.price - b.price
      );
      break;

    case "high-low":
      filteredProducts.sort(
        (a, b) => b.price - a.price
      );
      break;

    case "rating":
      filteredProducts.sort(
        (a, b) => b.rating - a.rating
      );
      break;

    case "name":
      filteredProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    default:
      break;
  }

  return (
    <section className="container my-5">
      {/* Heading */}
      <div className="text-center mb-4">
        <h2 className="featured-title">
          Featured Products
        </h2>

        <p className="featured-subtitle">
          Newest trends from top brands
        </p>
      </div>

      {/* Sort & Count */}
      <div className="row mb-4 align-items-center">
        <div className="col-md-4">
          <select
            className="form-select"
            value={sortOption}
            onChange={(e) =>
              setSortOption(e.target.value)
            }
          >
            <option value="default">
              Sort Products
            </option>

            <option value="low-high">
              Price: Low → High
            </option>

            <option value="high-low">
              Price: High → Low
            </option>

            <option value="rating">
              Highest Rated
            </option>

            <option value="name">
              Name A-Z
            </option>
          </select>
        </div>

        <div className="col-md-8 text-md-end mt-3 mt-md-0">
          <span className="text-secondary">
            Showing{" "}
            {filteredProducts.length} Products
          </span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        {categories.map((category) => (
          <button
            key={category}
            className={`btn ${
              selectedCategory === category
                ? "btn-dark"
                : "btn-outline-dark"
            }`}
            onClick={() =>
              setSelectedCategory(category)
            }
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="row g-4">
        {filteredProducts.map((product) => {
          const discount = Math.round(
            ((product.oldPrice -
              product.price) /
              product.oldPrice) *
              100
          );

          return (
            <div
              key={product.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3"
            >
              <div className="product-card h-100">
                {/* Badge */}
                <span className="product-badge">
                  {product.badge}
                </span>

                {/* Wishlist */}
                <button
                  className="wishlist-btn"
                  onClick={() =>
                    toggleWishlist(product)
                  }
                >
                  <FaHeart
                    color={
                      isInWishlist(product.id)
                        ? "red"
                        : "#bbb"
                    }
                  />
                </button>

                {/* Discount */}
                <span className="discount-badge">
                  -{discount}%
                </span>

                {/* Product Image */}
                <Link
                  to={`/product/${product.id}`}
                >
                  <div className="product-image-wrapper">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                  </div>
                </Link>

                {/* Content */}
                <div className="product-content">
                  <p className="product-brand">
                    {product.brand}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    className="text-decoration-none text-dark"
                  >
                    <h5 className="product-name">
                      {product.name}
                    </h5>
                  </Link>

                  <p className="text-muted small">
                    {product.category}
                  </p>

                  {/* Rating */}
                  <div className="product-rating">
                    {[...Array(5)].map(
                      (_, index) =>
                        index <
                        product.rating ? (
                          <FaStar
                            key={index}
                            className="star-filled"
                          />
                        ) : (
                          <FaRegStar
                            key={index}
                            className="star-empty"
                          />
                        )
                    )}

                    <span className="review-count ms-2">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="product-price">
                    <span className="current-price">
                      ${product.price}
                    </span>

                    <span className="old-price ms-2">
                      ${product.oldPrice}
                    </span>
                  </div>

                  {/* Stock */}
                  <p className="stock-text">
                    Only {product.stock} left
                    in stock
                  </p>

                  {/* Add To Cart */}
                  <button
                    className="add-cart-btn"
                    onClick={() =>
                      addToCart(product)
                    }
                  >
                    <FaShoppingCart className="me-2" />
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* No Products */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-5">
          <h4>No Products Found</h4>
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;