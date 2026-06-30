import {
  createContext,
  useContext,
  useState,
} from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add Product To Cart
  const addToCart = (product) => {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );

      toast.info(
        `${product.name} quantity updated 🛒`
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);

      toast.success(
        `${product.name} added to cart 🛒`
      );
    }
  };

  // Remove Product
  const removeFromCart = (id) => {
    const product = cartItems.find(
      (item) => item.id === id
    );

    setCartItems(
      cartItems.filter((item) => item.id !== id)
    );
    
    if (product) {
      toast.error(
        `${product.name} removed from cart`
      );
    }
  };

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    const product = cartItems.find(
      (item) => item.id === id
    );

    const updatedCart = cartItems
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updatedCart);

    const removedItem = updatedCart.find(
      (item) => item.id === id
    );

    if (!removedItem && product) {
      toast.error(
        `${product.name} removed from cart`
      );
    }
  };

  // Clear Cart
  const clearCart = () => {
    setCartItems([]);
    toast.warning("Cart Cleared 🗑️");
  };

  // Total Cart Quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Cart Price
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () =>
  useContext(CartContext);