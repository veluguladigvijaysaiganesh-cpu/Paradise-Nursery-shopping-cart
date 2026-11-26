import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

function App() {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <div className="app">
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <div className="landing-page">
              {/* Navbar */}
              <div className="navbar landing-navbar">
                <div className="navbar-brand">
                  <Link to="/" className="nav-link brand-link">🌿 Paradise Nursery</Link>
                </div>
                <div className="navbar-links">
                  <Link to="/" className="nav-link active-link">Home</Link>
                  <Link to="/products" className="nav-link">Plants</Link>
                  <Link to="/cart" className="nav-link cart-link">
                    🛒 Cart
                    {totalQuantity > 0 && (
                      <span className="cart-badge">{totalQuantity}</span>
                    )}
                  </Link>
                </div>
              </div>

              <div className="landing-content">
                <div className="landing-overlay">
                  <h1 className="landing-title">Paradise Nursery</h1>
                  <p className="landing-subtitle">Where Green Meets Serenity</p>
                  <p className="landing-description">
                    Welcome to Paradise Nursery, your one-stop destination for beautiful houseplants.
                    Transform your living space into a lush, green paradise with our hand-picked
                    collection of air-purifying, aromatic, and insect-repellent plants.
                  </p>
                  <button
                    className="get-started-btn"
                    onClick={handleGetStarted}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          }
        />

        {/* Product Listing Page */}
        <Route path="/products" element={<ProductList />} />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            <div>
              {/* Navbar */}
              <div className="navbar">
                <div className="navbar-brand">
                  <Link to="/" className="nav-link brand-link">🌿 Paradise Nursery</Link>
                </div>
                <div className="navbar-links">
                  <Link to="/" className="nav-link">Home</Link>
                  <Link to="/products" className="nav-link">Plants</Link>
                  <Link to="/cart" className="nav-link cart-link active-link">
                    🛒 Cart
                    {totalQuantity > 0 && (
                      <span className="cart-badge">{totalQuantity}</span>
                    )}
                  </Link>
                </div>
              </div>
              <CartItem />
            </div>
          }
        />

        {/* About Us Page */}
        <Route
          path="/about"
          element={
            <div>
              {/* Navbar */}
              <div className="navbar">
                <div className="navbar-brand">
                  <Link to="/" className="nav-link brand-link">🌿 Paradise Nursery</Link>
                </div>
                <div className="navbar-links">
                  <Link to="/" className="nav-link">Home</Link>
                  <Link to="/products" className="nav-link">Plants</Link>
                  <Link to="/cart" className="nav-link cart-link">
                    🛒 Cart
                    {totalQuantity > 0 && (
                      <span className="cart-badge">{totalQuantity}</span>
                    )}
                  </Link>
                </div>
              </div>
              <AboutUs />
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
