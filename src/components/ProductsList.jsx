import React, { useEffect, useState } from 'react';
import { useNavigate,Outlet,useLocation } from 'react-router-dom';
import products from '../data/products';
import './Products.css';
import Header from './Header'

import {
  getCartFromStorage,
  saveCartToStorage,
  addToCart,
  totalCartQuantity
} from '../data/cart';

export default function ProductList() {

   /* const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://supersimplebackend.dev/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []); */ 
  
  const location = useLocation();
  const isOnCheckoutPage = location.pathname.endsWith('/checkout')
  const navigate = useNavigate();
  

  // Auth state
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState(getCartFromStorage());
  const [selectedQuantities, setSelectedQuantities] = useState({});
  const [addedProductIds, setAddedProductIds] = useState(new Set());

  const username = localStorage.getItem('currentUser') || 'Guest';


  // Auth check
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    setIsAuthChecked(true);

    if (!loggedIn) {
      navigate('/products/login');
    }
  }, [navigate]);

  // Save cart to storage on changes
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  const handleAddToCart = (product, quantity = 1) => {
    setCartItems(prevCart => {
      const updatedCart = addToCart(prevCart, product, quantity);
      return updatedCart;
    });

    // Show "Added" temporarily
    setAddedProductIds(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedProductIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 1500);
  };

  const handleLogout = () => {
  console.log("Logout clicked"); // ✅ Check this shows in browser console
  setShowConfirm(true);
};


  const confirmLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    navigate('/products/login');
  };

  const cancelLogout = () => setShowConfirm(false);

  if (!isAuthChecked) return null;
  if (!isLoggedIn) return null;

  const totalQuantity = totalCartQuantity(cartItems);

  const Checkout=()=>{ 
    return (
    <button
      className="checkout-button"
      onClick={() => navigate('/products/products-list/checkout')}>
      Go to Checkout
  </button>
    )
    }
    
  return (
    <div className="product-list-container">
      <Header cartItems={cartItems} />

      <header className="cart-header">
        <div className='header-list'>
          <h2>🛍️ Product List</h2>
          <div className="welcome-text">
            Welcome{username ? `, ${username}` : ''}
          </div>
          <Checkout />
        </div>
 
        <div className='header-status'>
          <div className="cart-status">🛒 Cart Items: {totalQuantity}</div>
         
          <button className="log-out" onClick={handleLogout}>Logout</button>

          {showConfirm && (
            <div className="confirm-box">
              <p>Are you sure you want to logout?</p>
              <div className="yes-no">
                <button className="confirmation" onClick={confirmLogout}>Yes</button>
                <button className="confirmation" onClick={cancelLogout}>No</button>
              </div>
            </div>
          )}
        </div>
      </header>
      {/* render products list */}
    {!isOnCheckoutPage && (
      <div className='products-grid'>
        {products.map((product) => (
          <div className="product-container" key={product.id}>
            <div className="product-image-container">
              <img className="product-image"  src={ product.image }   /* src={`https://supersimplebackend.dev${product.image}`} alt={product.name} */ />
            </div>

            <div className="product-name limit-text-to-2-lines">
              {product.name}
            </div>

            <div className="product-rating-container">
              {"⭐".repeat(Math.floor(product.rating.stars))}
              {product.rating.stars % 1 !== 0 && "½"}
              <div className="product-rating-count link-primary">
                ({product.rating.count})
              </div>
            </div>

            <div className="product-price">
              ${(product.priceCents / 100).toFixed(2)}
            </div>

            <div>
              <select
                className="product-quantity-select"
                value={selectedQuantities[product.id] || 1}
                onChange={(e) =>
                  setSelectedQuantities({
                    ...selectedQuantities,
                    [product.id]: parseInt(e.target.value)
                  })
                }
              >
                {[...Array(10)].map((_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="product-spacer"></div>

           {/*  {addedProductIds.has(product.id) && (
              <div className="added-to-cart">
                <img src="images/icons/checkmark.png" alt="Checkmark" />
                Added
              </div>
            )} */}
            {addedProductIds.has(product.id) && (
            <div className={`added-to-cart ${addedProductIds.has(product.id) ? 'visible' : ''}`}>
              <img src="/images/icons/checkmark.png" alt="Checkmark" />
              &nbsp;
              Added to cart
            </div>
)}


            <button
              className="add-to-cart-button button-primary"
              onClick={() => handleAddToCart(product, selectedQuantities[product.id] || 1)}>
              {/* {addedProductIds.has(product.id) ? 'Added' : 'Add to Cart'} */}
              Add to cart
            </button>
          </div>
        ))}
      </div>
    )}
      <Outlet />  
    </div>
  );
}
