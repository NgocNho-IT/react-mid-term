import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import BaseLayout from './layouts/BaseLayout';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Category from './pages/Category';
import CategorySummary from './pages/CategorySummary';
import Login from './pages/Login';
import Search from './pages/Search';
import Cart from './pages/Cart';         
import Checkout from './pages/Checkout'; 
import Register from './pages/Register'; 
import './App.css';

function App() {
  return (
    <CartProvider> 
      <Router>
        <Routes>
          <Route path="/" element={<BaseLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="about" element={<About />} />
            <Route path="category/:name" element={<Category />} />
            <Route path="categories" element={<CategorySummary />} />
            <Route path="search" element={<Search />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="register" element={<Register />} />
            <Route path="*" element={<div className="container text-center mt-5"><h2>404!</h2></div>} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;