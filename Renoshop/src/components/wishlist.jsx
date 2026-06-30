import React from "react";
import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  return (
    <div className="container my-5">
      <h2>My Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <h4>No items in wishlist</h4>
      ) : (
        <div className="row">
          {wishlistItems.map((item) => (
            <div
              className="col-md-4 mb-4"
              key={item.id}
            >
              <div className="card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  height="250"
                />

                <div className="card-body">
                  <h5>{item.name}</h5>
                  <p>${item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;