import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import "./App.css";

import HomeLayout from "./components/Layout/HomeLayout";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import ProductDetails from "./components/ProductDetails";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import AdminLogin from "./components/AdminLogin";
import Admin from "./components/Admin";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
    },
    {
      path: "/cart",
      element: <Cart />,
    },
    {
      path: "/wishlist",
      element: <Wishlist />,
    },
    {
      path: "/product/:id",
      element: <ProductDetails />,
    },
    {
      path: "/checkout",
      element: <Checkout />,
    },
    {
      path: "/order-success",
      element: <OrderSuccess />,
    },
    {
      path: "/admin-login",
      element: <AdminLogin />,
    },
    {
      path: "/admin",
      element: <Admin />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;