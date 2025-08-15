import { Routes, Route, NavLink,Outlet } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Products from './components/Products'; // Acts as a layout with <Outlet />
import './App.css';
import logo from './assets/logo.png';
import ContactInfo from './components/pages/ContactInfo';
import ContactInputting from './components/pages/ContactInputting';
import Login from './components/pages/Login';
import ProductsList from './components/ProductsList'
import Checkout from './components/Checkout';

function App() {
  return (
    <div>
      <nav className="nav-bar">
        <img className="logo" src={logo} alt="Logo" />
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
        </ul>
        <button className="start-btn">Get Started</button>
      </nav>

      <Routes>
        {/* Main pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Contact with nested routes */}
        <Route path="/contact" element={<Contact />}>
          <Route path="info" element={<ContactInfo />} />
          <Route path="ipt" element={<ContactInputting />} />
        </Route>

        {/* Products with nested pages */}
        <Route path="/products" element={<Products />}>
          <Route path="login" element={<Login />} > </Route>
            <Route path='products-list' element={<ProductsList />}>
             <Route path='checkout' element={<Checkout />}/>

            </Route>
          
        </Route>
         {/* <Route path="/checkout" element={<Checkout />} /> */} 
      </Routes>
    </div>
  );
}

export default App;
