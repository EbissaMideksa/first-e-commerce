// src/pages/Checkout.jsx

import React, { useEffect, useState } from 'react';
import { getCartFromStorage, totalCartQuantity } from '../data/cart';
import products from '../data/products';
import './Checkout.css'; // optional for styling
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const [cartItems, setCartItems] = useState({});
  const [cartDetails, setCartDetails] = useState([]);
  //const [updateCart,setUpdateCart]=useState()
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
const [editedQuantity, setEditedQuantity] = useState(1);


  useEffect(() => {
    const items = getCartFromStorage();
    setCartItems(items);

  
    // Match product details using product IDs
    const details = Object.entries(items).map(([productId, item]) => {
      const product = products.find(p => p.id.toString() === productId);
      return {
        ...item,
        id: productId,
        image: product?.image || '',
        priceCents: product?.priceCents || 0
      };
    });

    setCartDetails(details);
  }, []);

  const totalQuantity = totalCartQuantity(cartItems);
  const totalPrice = cartDetails.reduce((sum, item) => sum + item.quantity * item.priceCents, 0);

  const ProductsList=()=>{
    return(
      <button onClick={() => navigate('/products/products-list')}>Go to Products List</button>
    )
  }
 const deleteBtn = (id) => {
  const updatedCart = { ...cartItems };
  delete updatedCart[id];

  setCartItems(updatedCart);

  const updatedDetails = cartDetails.filter(item => item.id !== id);
  setCartDetails(updatedDetails);
};

/* const updateQuantity = (id, newQty) => {
  const updatedCart = { ...cartItems, [id]: { ...cartItems[id], quantity: newQty } };
  setCartItems(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart)); // Save to local storage

  const updatedDetails = cartDetails.map(item =>
    item.id === id ? { ...item, quantity: newQty } : item
  );
  setCartDetails(updatedDetails);
}; */

const saveQuantity = (id) => {
  const updatedCart = {
    ...cartItems,
    [id]: { ...cartItems[id], quantity: editedQuantity }
  };
  setCartItems(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart));

  const updatedDetails = cartDetails.map(item =>
    item.id === id ? { ...item, quantity: editedQuantity } : item
  );
  setCartDetails(updatedDetails);
  setEditingId(null);
};


const handleKeyDown=(e,id)=>{
  if(e.key==='Enter'){
    saveQuantity(id)
  }
}
const cancelEdit = () => {
  setEditingId(null);
};


  return (
    <div className="checkout-container">
    <ProductsList/>
      <h2>🛒 Checkout Page</h2>

      {cartDetails.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="checkout-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price Each</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartDetails.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.image} alt={item.name} width={70} /> {item.name}
                  </td>
                  {/* <td>{item.quantity} <span onClick={() => updateQuantity(item.id)} className='update-quantity'>Update</span></td>
                   */}
                   <td>
                      {editingId === item.id ? (
                        <div className='editingQuantity'>
                          <span
                            value={editedQuantity}
                            onChange={(e) => setEditedQuantity(parseInt(e.target.value))}>
                           {/*  {[...Array(10)].map((_, index) => (
                              <option key={index + 1} value={index + 1}>
                                {index + 1}
                              </option>
                            ))} */}
                            <input type="number" className='inputtingUpdate'
                             onKeyDown={(e)=>handleKeyDown(e,item.id)}/>
                          </span>
                          <button  className='saveBtn' onClick={() => saveQuantity(item.id)}>Save</button>
                          <button className='cancelBtn' onClick={cancelEdit}>Cancel</button>
                        </div>
                      ) : (
                        <>
                          {item.quantity}
                          <span
                            className="update-quantity"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditedQuantity(item.quantity);
                            }}
                            style={{ marginLeft: '8px', cursor: 'pointer', color: 'blue' }}
                          >
                            Update
                          </span>
                        </>
                      )}
                    </td>

                  <td>${(item.priceCents / 100).toFixed(2)}</td>
                  <td> ${((item.quantity * item.priceCents) / 100).toFixed(2)}</td>
                  <td><button onClick={() => deleteBtn(item.id)} className='deleteBtn'>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="checkout-summary">
            <p><strong>Total Items:</strong> {totalQuantity}</p>
            <p><strong>Total Price:</strong> ${ (totalPrice / 100).toFixed(2) }</p>
          </div>
        </>
      )}
    </div>
  );
}
