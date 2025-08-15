/* import React from 'react';
import './ContactInputting.css'

const ContactInputting = () => {
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    alert('Form Submitted successfully!');
  };

  return (
    <div>
      <form className="form-filling" onSubmit={handleSubmit}>
        <label htmlFor="username">
          User Name:
          <input type="text" id="username" placeholder="User Name" />
        </label>

        <label htmlFor="email">
          User Email:
          <input type="email" id="email" placeholder="User Email" />
        </label>

        <label htmlFor="password">
          Password:
          <input type="password" id="password" placeholder="User Password" />
        </label>

        {/* ✅ Submit button outside label }
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactInputting;
 



/* import React, { useState } from 'react';

const ContactInputting = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
const [submitStatus, setSubmitStatus] = useState('');

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);


  // Handle input change
   const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value
    }));
  };
 
/*  const handleSubmit = (e) => {
  e.preventDefault();
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    setSubmitStatus(''); // clear message on validation error
  } else {
    setErrors({});
    setSubmitStatus('Form submitted successfully! ✅');
    
    // Optionally send data to API...
    
    setFormData({ username: '', email: '', password: '' });
  }
};
 
 
  // Validate input fields
  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
  e.preventDefault();

  if (loading) return; // prevent duplicate submissions

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    setSubmitStatus('');
    return;
  }

  // Clear validation errors
  setErrors({});
  setLoading(true);      // Show spinner

  // Simulate 3s loading
  setTimeout(() => {
    setLoading(false);   // Hide spinner
    setSubmitStatus('Form submitted successfully! ✅');

    // Optional: Reset form
    setFormData({
      username: '',
      email: '',
      password: ''
    });
  }, 3000);
};



  return (
    <div>
      <form className="form-filling" onSubmit={handleSubmit}>
        <label htmlFor="username">
          User Name:
          <input
            type="text"
            id="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="User Name"
          />
          {errors.username && <p className="error">{errors.username}</p>}
        </label>

        <label htmlFor="email">
          User Email:
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="User Email"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </label>

        <label htmlFor="password">
          Password:
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="User Password"
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </label>

        {/* <button type="submit">Submit</button> }

        {/*<button type="submit" disabled={!!submitStatus}>
          {submitStatus ? 'Submitted' : 'Submit'}
        </button> }

      <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" style={{ marginRight: '8px' }}></span>
                Submitting...
              </>
            ) : (
              'Submit'
            )}
          </button>

          {/* Show success message only after loading completes }
          {!loading && submitStatus && (
            <p className="success-msg">{submitStatus}</p>
          )}

          </form>
    </div>
  );
};

export default ContactInputting;
 */




import React, { useState } from 'react';
import './ContactInputting.css';

const ContactInputting = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [submitStatus, setSubmitStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('');
      return;
    }

    setErrors({});
    setLoading(true); // Start spinner

    // Simulate form submission delay
    setTimeout(() => {
      setLoading(false); // Stop spinner
      setSubmitStatus('Form submitted successfully! ✅');
      setTimeout(() => {
        setSubmitStatus('');
      }, 3000);
      

      setFormData({
        username: '',
        email: '',
        password: ''
      });
    }, 3000);
  };

  return (
    <div>
      <form className="form-filling" onSubmit={handleSubmit}>
        <label htmlFor="username">
          User Name:
          <input
            type="text"
            id="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="User Name"
            disabled={loading}
          />
          {errors.username && <p className="error">{errors.username}</p>}
        </label>

        <label htmlFor="email">
          User Email:
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="User Email"
            disabled={loading}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </label>

        <label htmlFor="password">
          Password:
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="User Password"
            disabled={loading}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </label>

        <button type="submit" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner"></span>
              &nbsp;Submitting...
            </>
          ) : (
            'Submit'
          )}
        </button>

        {/* Show success message when not loading */}
        {!loading && submitStatus && (
          <p className="success-msg">{submitStatus}</p>
        )}
      </form>
    </div>
  );
};

export default ContactInputting;
