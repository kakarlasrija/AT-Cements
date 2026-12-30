import React from "react";
import { Route, Routes } from "react-router-dom";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import ResponsiveAppBar from "./Components/Navbar";
import Home from "./Components/Home";
import Products from "./Components/Products";
import Checkout from "./Components/Checkout";
import Login from "./Auth/Login";
import Logout from "./Auth/Logout";
import SignUp from "./Auth/SignUp";
import { ToastContainer } from "react-toastify";
import ProductDetails from "./Components/ProductDetails";
import Cart from "./Components/Cart";
import OrderStatus from "./Components/OrderStatus";
import OrderHistory from "./Components/OrderHistory";
import ChatAssistant from "./Components/ChatAssistant";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--zinc-page)" }}>
      <ResponsiveAppBar />
      <ToastContainer position="bottom-center" hideProgressBar={false} newestOnTop />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="logout" element={<Logout />} />
          <Route path="signUp" element={<SignUp />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="cart" element={<Cart />} />
          <Route path="products/:productId" element={<ProductDetails />} />
          <Route path="orders" element={<OrderHistory />} />
          <Route path="orders/:orderId" element={<OrderStatus />} />
          <Route path="orderStatus" element={<OrderStatus />} />
        </Routes>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
