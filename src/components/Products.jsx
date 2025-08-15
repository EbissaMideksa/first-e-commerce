import React from 'react'
import { Link,Outlet } from 'react-router-dom'


const Products = () => {
  return (
    <div>
      This is Products Page! 
       <nav> <Link to="login">Login here</Link></nav>
      <Outlet />
    </div>
  )
}

export default Products
