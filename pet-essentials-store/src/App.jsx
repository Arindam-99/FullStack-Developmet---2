import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Services from "./pages/Services";
import Profile from "./pages/Profile";
import Grooming from "./pages/Grooming";
import Accessories from "./pages/Accessories";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="App d-flex flex-column min-vh-100">
          <Header onSearch={handleSearch} searchQuery={searchQuery} />

          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/products"
                element={<Products searchQuery={searchQuery} />}
              />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/services" element={<Services />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/grooming" element={<Grooming />} />
              <Route path="/accessories" element={<Accessories />} />
              <Route path="/login" element={<Login />} />
              <Route path="/orders" element={<Orders />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
