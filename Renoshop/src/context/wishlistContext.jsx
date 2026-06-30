import {
  createContext,
  useContext,
  useState,
} from "react";

import { toast } from "react-toastify";

const WishlistContext = createContext();

export const WishlistProvider = ({
  children,
}) => {
  const [wishlistItems, setWishlistItems] =
    useState([]);

  const toggleWishlist = (product) => {
    const exists = wishlistItems.find(
      (item) => item.id === product.id
    );

    if (exists) {
      setWishlistItems(
        wishlistItems.filter(
          (item) => item.id !== product.id
        )
      );

      toast.info(
        `${product.name} removed from wishlist 💔`
      );
    } else {
      setWishlistItems([
        ...wishlistItems,
        product,
      ]);

      toast.success(
        `${product.name} added to wishlist ❤️`
      );
    }
  };

  const isInWishlist = (id) => {
    return wishlistItems.some(
      (item) => item.id === id
    );
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    toast.warning("Wishlist cleared");
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () =>
  useContext(WishlistContext);