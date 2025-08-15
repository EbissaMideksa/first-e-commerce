import React from 'react'
import './Header.css'
import {totalCartQuantity} from '../data/cart'
import {useNavigate} from 'react-router-dom'

const Header = ({cartItems}) => {
  
 const Checkout = ({ children, className }) => {
  const navigate = useNavigate();

  return (
    <span
      className={className}
      onClick={() => navigate('/products/products-list/checkout')}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </span>
  );
};

const ProductsList=({children,className})=>{
  const navigate=useNavigate();
  return (
    <span
      className={className}
      onClick={() => navigate('/products/products-list')}
      style={{ cursor: 'pointer' }}
    >
      {children}
    </span>
  );

}
  return (
     <div className="amazon-header">
      <div className="amazon-header-left-section">
        <ProductsList className="header-link">
          <img className="amazon-logo"
            src="/images/amazon-logo-white.png"/>
          <img className="amazon-mobile-logo"
            src="/images/amazon-mobile-logo-white.png"/>
        </ProductsList>
      </div>

      <div className="amazon-header-middle-section">
        <input className="search-bar" type="text" placeholder="Search"/>

        <button className="search-button">
          <img className="search-icon" src="/images/icons/search-icon.png"/>
        </button>
      </div>

      <div className="amazon-header-right-section">
        <a className="orders-link header-link" href="orders.html">
          <span className="returns-text">Returns</span>
          <span className="orders-text">& Orders</span>
        </a>

        <Checkout className="cart-link header-link">
          <img className="cart-icon" src="/images/icons/cart-icon.png" />
          <div className="cart-quantity js-cart-quantity">
            {totalCartQuantity(cartItems)}
          </div>
          <div className="cart-text">Cart</div>
        </Checkout>

      </div>
    </div>
  )
}

export default Header
