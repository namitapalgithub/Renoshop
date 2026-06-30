import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const OrderSuccess = () => {
  const order = JSON.parse(
    localStorage.getItem("lastOrder")
  );

  return (
    <div className="container my-5">
      <div className="card shadow border-0">
        <div className="card-body text-center py-5">
          <FaCheckCircle
            className="text-success mb-3"
            size={80}
          />

          <h1 className="text-success">
            Order Placed Successfully!
          </h1>

          <p className="text-muted fs-5">
            Thank you for shopping with us.
          </p>

          {order && (
            <>
              <h4 className="mt-4">
                Order ID: #{order.id}
              </h4>

              <p className="mb-1">
                Order Date: {order.date}
              </p>

              <p className="fw-bold">
                Total Amount: $
                {order.total.toFixed(2)}
              </p>
            </>
          )}

          <div className="mt-4">
            <Link
              to="/"
              className="btn btn-primary me-2"
            >
              Continue Shopping
            </Link>

            <Link
              to="/cart"
              className="btn btn-outline-secondary"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;