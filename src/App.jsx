import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [cart, setCart] = useLocalStorage('cart', []);

  const products = [
    { id: 1, name: "Phone", price: 500, image: "/phone.png", stock: true, description: "Latest smartphone with advanced features." },
    { id: 2, name: "Laptop", price: 1200, image: "/laptop.png", stock: true, description: "High-performance laptop for work and play." },
    { id: 3, name: "Headphones", price: 200, image: "/headphone.png", stock: false, description: "Wireless headphones with noise cancellation." }
  ];

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route
          path="/"
          element={<Home products={products} addToCart={addToCart} />}
        />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} total={total} />} />
        <Route path="/product/:id" element={<ProductDetails products={products} addToCart={addToCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
