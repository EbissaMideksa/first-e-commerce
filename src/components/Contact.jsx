import React from 'react'
import { Outlet, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import ContactInfo from './pages/ContactInfo'
import ContactInputting from './pages/ContactInputting'

const Contact = () => {
  return (
    <div>
      <h1>This is Contact page</h1>
      <nav className='nav-bar-sub'>
        <Link to="info">Contact Info</Link> 
         <Link to="ipt">Input Form</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default Contact
