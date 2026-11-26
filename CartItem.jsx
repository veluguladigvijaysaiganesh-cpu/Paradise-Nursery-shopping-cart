import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, incrementQuantity, decrementQuantity } from './CartSlice';
import { Link } from 'react-router-dom';

function CartItem() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total cost of all items in the cart
  const totalCartAmount = cartItems.reduce(
    (total, item) => total + item.cost * item.quantity,
    0
  );

  // Calculate total number of plants
  const totalPlants = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(incrementQuantity({ name: item.name }));
  };

  const handleDecrement = (item) => {
    dispatch(decrementQuantity({ name: item.name }));
  };

  const handleRemove = (item) => {
    dispatch(removeItem({ name: item.name }));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Our checkout feature is under development.');
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">
        🛒 Your Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added any plants yet!</p>
          <Link to="/products" className="continue-shopping-btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-summary-top">
            <p><strong>Total Plants:</strong> {totalPlants}</p>
            <p><strong>Total Cart Amount:</strong> ${totalCartAmount.toFixed(2)}</p>
          </div>

          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.name} className="cart-item-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">Unit Price: ${item.cost.toFixed(2)}</p>
                  <p className="cart-item-subtotal">
                    Subtotal: ${(item.cost * item.quantity).toFixed(2)}
                  </p>

                  <div className="cart-item-quantity">
                    <button
                      className="quantity-btn"
                      onClick={() => handleDecrement(item)}
                    >
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => handleRemove(item)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-bottom">
            <h3>Total Amount: ${totalCartAmount.toFixed(2)}</h3>
            <div className="cart-action-buttons">
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
