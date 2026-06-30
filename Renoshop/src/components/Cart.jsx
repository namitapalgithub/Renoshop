import React from "react";
import {
  FaTrash,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Shopping Cart</h2>

        {cartItems.length > 0 && (
          <button
            className="btn btn-outline-danger"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <h4>Your cart is empty 🛒</h4>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card mb-3 shadow-sm"
            >
              <div className="card-body">
                <div className="row align-items-center">
                  {/* Product Image */}
                  <div className="col-md-2 text-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="col-md-4">
                    <h5>{item.name}</h5>
                    <p className="text-muted mb-1">
                      {item.brand}
                    </p>
                    <p className="fw-bold mb-0">
                      ${item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="col-md-3">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        <FaMinus />
                      </button>

                      <span className="fw-bold">
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="col-md-2 text-center">
                    <strong>
                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </strong>
                  </div>

                  {/* Remove Button */}
                  <div className="col-md-1 text-end">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Cart Summary */}
          <div className="card shadow-sm mt-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-0">
                  Total: ${total.toFixed(2)}
                </h3>

                <button
                  className="btn btn-success px-4"
                  onClick={() =>
                    navigate("/checkout")
                  }
                >
                  Proceed To Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;