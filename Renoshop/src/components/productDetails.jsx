import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaStar,
  FaRegStar,
  FaShoppingCart,
  FaHeart,
  FaArrowLeft,
} from "react-icons/fa";

import products from "../data/products";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductDetails = () => {
  const { id } = useParams();

  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } =
    useWishlist();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>

        <Link
          to="/"
          className="btn btn-dark mt-3"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) *
      100
  );

  return (
    <div className="container py-5">
      {/* Back Button */}
      <Link
        to="/"
        className="btn btn-outline-dark mb-4"
      >
        <FaArrowLeft className="me-2" />
        Back To Products
      </Link>

      <div className="row align-items-center g-5">
        {/* Product Image */}
        <div className="col-lg-6">
          <div className="border rounded p-3 shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid w-100 rounded"
              style={{
                maxHeight: "500px",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="col-lg-6">
          <p className="text-success fw-semibold mb-2">
            {product.brand}
          </p>

          <h2 className="fw-bold mb-3">
            {product.name}
          </h2>

          <span className="badge bg-dark mb-3">
            {product.category}
          </span>

          {/* Rating */}
          <div className="mb-3">
            {[...Array(5)].map(
              (_, index) =>
                index < product.rating ? (
                  <FaStar
                    key={index}
                    className="text-warning"
                  />
                ) : (
                  <FaRegStar
                    key={index}
                    className="text-secondary"
                  />
                )
            )}

            <span className="ms-2 text-muted">
              ({product.reviews} Reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-3">
            <h3 className="text-success fw-bold d-inline">
              ${product.price}
            </h3>

            <span className="ms-3 text-muted text-decoration-line-through">
              ${product.oldPrice}
            </span>
          </div>

          {/* Discount */}
          <p className="text-danger fw-bold">
            Save {discount}% Today
          </p>

          {/* Stock */}
          <p className="fw-semibold">
            Stock Available:
            <span className="text-success ms-2">
              {product.stock}
            </span>
          </p>

          {/* Description */}
          <div className="mt-4">
            <h5>Description</h5>

            <p className="text-muted">
              Experience premium quality with{" "}
              {product.name} from{" "}
              {product.brand}. Designed for
              durability, comfort and modern
              style. Perfect for everyday use
              and long-lasting performance.
            </p>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-success px-4"
              onClick={() =>
                addToCart(product)
              }
            >
              <FaShoppingCart className="me-2" />
              Add To Cart
            </button>

            <button
              className="btn btn-outline-danger px-4"
              onClick={() =>
                toggleWishlist(product)
              }
            >
              <FaHeart
                className={
                  isInWishlist(product.id)
                    ? "text-danger"
                    : ""
                }
              />
              <span className="ms-2">
                {isInWishlist(product.id)
                  ? "Wishlisted"
                  : "Wishlist"}
              </span>
            </button>
          </div>

          {/* Extra Info */}
          <div className="mt-5 border-top pt-3">
            <p>
              <strong>Brand:</strong>{" "}
              {product.brand}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {product.category}
            </p>

            <p>
              <strong>Product ID:</strong>{" "}
              #{product.id}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;