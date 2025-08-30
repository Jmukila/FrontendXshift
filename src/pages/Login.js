import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Enhanced helper function to determine which field the error belongs to
  const getErrorType = (errorMessage) => {
    if (errorMessage.toLowerCase().includes('email') || errorMessage.includes('EMAIL_NOT_FOUND') || errorMessage.toLowerCase().includes('user not found')) {
      return 'email';
    }
    if (errorMessage.toLowerCase().includes('password') || errorMessage.toLowerCase().includes('invalid credentials') || errorMessage.toLowerCase().includes('incorrect password')) {
      return 'password';
    }
    return 'general'; // For errors that don't match any specific field
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call backend API
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Store tokens in localStorage
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      localStorage.setItem('user_email', formData.email);

      // Keep validations intact - still use demo info if needed
      const userData = {
        email: formData.email,
        name: 'Demo User', // You can replace this with backend user data if returned
        username: formData.email.split('@')[0],
        profileImage: 'https://via.placeholder.com/48/1da1f2/ffffff?text=DU',
      };

      onLogin(userData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <FaTwitter className="twitter-logo" />
          <h1>Sign in to Twitter</h1>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Only show general errors at the top */}
          {error && getErrorType(error) === 'general' && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              disabled={loading}
              className={error && getErrorType(error) === 'email' ? 'input-error' : ''}
            />
            {/* Show email-specific errors below the email field */}
            {error && getErrorType(error) === 'email' && (
              <div className="field-error-message">
                {error}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={loading}
                className={error && getErrorType(error) === 'password' ? 'input-error' : ''}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {/* Show password-specific errors below the password field */}
            {error && getErrorType(error) === 'password' && (
              <div className="field-error-message">
                {error}
              </div>
            )}
          </div>

          <button
            type="submit"
            className={`submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Sign up
            </Link>
          </p>
        </div>

        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p>Email: demo@example.com</p>
          <p>Password: password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;