/* import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { NavLink } from 'react-router-dom'; // Only needed if you keep the link

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy validation
    if ((username === 'admin'|| username ==='Eebbaa') && password === '121212#') {
     // navigate('/products-menu');
     localStorage.setItem('isLoggedIn', 'true');
      navigate('/products/products-list');  // Go to products list after login


    } else {
      alert('Invalid credentials');
    }
  };
  

  return (
    <div>
      <form onSubmit={handleSubmit} className="form-filling">
        <div>
          <label htmlFor="username">Username</label>
          <input 
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        
        <div>
          <label htmlFor="password">Password</label>
          <input 
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button> </form>

    </div>
  );
}
 */



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false); // Toggle between login & signup
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || {};

    if (isSignUp) {
      // Prevent overwriting an existing user
      if (users[username]) {
        alert('Username already exists. Try logging in.');
        return;
      }

      // Save new user
      users[username] = password;
      localStorage.setItem('users', JSON.stringify(users));
      alert('Sign up successful! You can now log in.');
      setIsSignUp(false);
      return;
    }

    // LOGIN mode
    if (users[username] && users[username] === password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', username);
      navigate('/products/products-list');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form-filling">
        <h2>{isSignUp ? 'Sign Up' : 'Login'}</h2>
        
        <div>
          <label htmlFor="username">Username</label>
          <input 
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        
        <div>
          <label htmlFor="password">Password</label>
          <input 
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">{isSignUp ? 'Sign Up' : 'Login'}</button>

        <p style={{ marginTop: '10px' }}>
          {isSignUp ? 'Already have an account?' : "Don't have an account?"} 
          <button 
            type="button" 
            onClick={() => setIsSignUp(!isSignUp)} 
            style={{ marginLeft: '5px' }}
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </form>
    </div>
  );
}
