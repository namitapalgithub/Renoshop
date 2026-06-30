import React from "react";
import {
  FaShoppingCart,
  FaHeart,
  FaRetweet,
  FaStar,
  FaRegStar,
  FaShippingFast,
} from "react-icons/fa";
import { IoDiamondSharp } from "react-icons/io5";
import { TbLocationShare } from "react-icons/tb";
import { RiExchange2Line } from "react-icons/ri";

import "./BestSeller.css";

import products from "../data/products";
import { useCart } from "../context/cartContext";
import { useWishlist } from "../context/wishlistContext";

const BestSeller = () => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } =
    useWishlist();

  const tagLines = [
    {
      icon: <IoDiamondSharp />,
      tag: "Special Offers",
      content: "Shop Big Save Big",
    },
    {
      icon: <TbLocationShare />,
      tag: "Free Delivery",
      content: "On Orders Above $99",
    },
    {
      icon: <RiExchange2Line />,
      tag: "30 Days Return",
      content: "Policy We Offers",
    },
    {
      icon: <FaShippingFast />,
      tag: "Fastest Shipping",
      content: "2 Days Express",
    },
  ];

  return (
    <div className="container-fluid my-5">
      <div className="row px-5 align-items-end">
        {/* Left Content */}
        <div className="col-12 col-lg-3 mb-4">
          <p className="m-0 fs-1 text-uppercase fw-semibold">
            Best Sellers
          </p>

          <p
            className="text-primary fs-4"
            style={{ fontFamily: "Dancing Script" }}
          >
            The best productions from us
          </p>

          <p>
            Discover our most loved products
            selected by customers from all
            categories.
          </p>
        </div>

        {/* Products */}
        {products.slice(0, 4).map((product) => (
          <div
            key={product.id}
            className="col-12 col-sm-6 col-lg-2 best-seller-products px-3 mb-4"
          >
            <div
              className="best-seller-img position-relative overflow-hidden"
              style={{ height: "300px" }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-100 img-start"
                style={{
                  height: "300px",
                  objectFit: "cover",
                }}
              />

              {/* Hover Icons */}
              <div className="icons-block child d-flex flex-column gap-2">
                <div
                  className="car-icon bg-primary p-2"
                  onClick={() =>
                    addToCart(product)
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <FaShoppingCart />
                </div>

                <div
                  className="like-icon bg-danger p-2"
                  onClick={() =>
                    toggleWishlist(product)
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  <FaHeart
                    color={
                      isInWishlist(product.id)
                        ? "white"
                        : "white"
                    }
                  />
                </div>

                <div className="retweet-icon bg-success p-2">
                  <FaRetweet />
                </div>
              </div>
            </div>

            <h5 className="mt-3 mb-1">
              {product.name}
            </h5>

            <p className="text-secondary mb-1">
              {product.brand}
            </p>

            <p className="fw-bold text-danger">
              ${product.price}
            </p>

            <div className="d-flex gap-1">
              {[...Array(5)].map(
                (_, index) =>
                  index < product.rating ? (
                    <FaStar
                      key={index}
                      className="text-warning"
                    />
                  ) : (
                    <FaRegStar key={index} />
                  )
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Features */}
      <div className="row mt-5">
        {tagLines.map((tagLine, index) => (
          <div
            key={index}
            className="col-12 col-sm-6 col-md-3 text-center bg-secondary bg-gradient border-end border-white border-2 py-4"
          >
            <p className="fs-1 text-light fw-bold">
              {tagLine.icon}
            </p>

            <p className="fs-4 text-light fw-semibold">
              {tagLine.tag}
            </p>

            <p className="text-light m-0">
              {tagLine.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;