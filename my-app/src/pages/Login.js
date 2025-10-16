import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate input fields
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }

    // Retrieve users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user with matching email and password
    const user = existingUsers.find(
      user => user.email === email && user.password === password
    );

    if (user) {
      // Store logged-in user info
      localStorage.setItem('currentUser', JSON.stringify({
        fullName: user.fullName,
        email: user.email
      }));
      alert(`Welcome back, ${user.fullName}!`);
      navigate('/home');
    } else {
      alert('Invalid email or password!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="btn-primary">Login</button>
        </form>
        <p className="redirect-text">
          Don't have an account? <span onClick={() => navigate('/register')} className="link">Register here</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
