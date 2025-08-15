/* // cart.js

export const getCartFromStorage = () => {
  const savedCart = localStorage.getItem('cartItems');
  return savedCart ? JSON.parse(savedCart) : {};
};

export const saveCartToStorage = (cartItems) => {
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
};

export const addToCart = (cartItems, product, quantity) => {
  return {
    ...cartItems,
    [product.id]: {
      name: product.name,
      quantity
    }
  };
};

export const totalCartQuantity = (cartItems) => {
  return Object.values(cartItems).reduce((sum, item) => sum + item.quantity, 0);
};
 */



// cart.js

// 🔒 Get current username (default to 'guest' if not found)
const getUsername = () => {
  return localStorage.getItem('currentUser') || 'guest';
};

// ✅ Get cart for the current user
export const getCartFromStorage = () => {
  const username = getUsername();
  const savedCart = localStorage.getItem(`cartItems_${username}`);
  return savedCart ? JSON.parse(savedCart) : {};
};
export const saveUser = (username) => {
  const stored = localStorage.getItem('userList');
  const users = stored ? JSON.parse(stored) : [];

  // Prevent duplicates
  if (!users.includes(username)) {
    users.push(username);
    localStorage.setItem('userList', JSON.stringify(users));
  }
};
export const getAllUsers = () => {
  const stored = localStorage.getItem('userList');
  return stored ? JSON.parse(stored) : [];
};

const users = getAllUsers();
console.log(users); // ['alice', 'john', 'guest']

// ✅ Save cart for the current user
export const saveCartToStorage = (cartItems) => {
  const username = getUsername();
  localStorage.setItem(`cartItems_${username}`, JSON.stringify(cartItems));
};

// ✅ Add item to cart
export const addToCart = (cartItems, product, quantity) => {
  return {
    ...cartItems,
    [product.id]: {
      name: product.name,
      quantity
    }
  };
};

// ✅ Calculate total quantity of items in cart
export const totalCartQuantity = (cartItems) => {
  return Object.values(cartItems).reduce((sum, item) => sum + item.quantity, 0);
};
