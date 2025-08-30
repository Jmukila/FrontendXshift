import React, { useState } from 'react';
import { Link ,useNavigate} from 'react-router-dom';
import { FaTwitter, FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';
import axios from 'axios';  

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Enhanced helper function to determine which field the error belongs to
  const getErrorType = (errorMessage) => {
    if (errorMessage.toLowerCase().includes('email') || errorMessage.includes('EMAIL_EXISTS')) {
      return 'email';
    }
    if (errorMessage.toLowerCase().includes('password') && errorMessage.toLowerCase().includes('match')) {
      return 'confirmPassword'; // Password mismatch shows below confirm password field
    }
    if (errorMessage.toLowerCase().includes('password') && errorMessage.toLowerCase().includes('6 characters')) {
      return 'password'; // Password length shows below password field
    }
    if (errorMessage.toLowerCase().includes('username')) {
      return 'username';
    }
    if (errorMessage.toLowerCase().includes('name')) {
      return 'name';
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

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    if (formData.username.length < 3) {
      setError('Username must be at least 3 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError('');

     try {
      const res = await axios.post("http://localhost:5000/signup", {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password
      });

      console.log("Signup response:", res.data);
      alert("Signup successful! Please log in.");
      navigate("/login");

    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      setError(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <FaTwitter className="twitter-logo" />
          <h1>Create your account</h1>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Only show general errors at the top */}
          {error && getErrorType(error) === 'general' && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              disabled={loading}
              className={error && getErrorType(error) === 'name' ? 'input-error' : ''}
            />
            {/* Show name-specific errors below the name field */}
            {error && getErrorType(error) === 'name' && (
              <div className="field-error-message">
                {error}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              required
              disabled={loading}
              className={error && getErrorType(error) === 'username' ? 'input-error' : ''}
            />
            {/* Show username-specific errors below the username field */}
            {error && getErrorType(error) === 'username' && (
              <div className="field-error-message">
                {error}
              </div>
            )}
          </div>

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
                {error === 'The user with the provided email already exists (EMAIL_EXISTS).' 
                  ? 'This email is already registered. Try signing in instead.' 
                  : error}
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
                placeholder="Create a password"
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

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="password-input">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                disabled={loading}
                className={error && getErrorType(error) === 'confirmPassword' ? 'input-error' : ''}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {/* Show password mismatch errors below the confirm password field */}
            {error && getErrorType(error) === 'confirmPassword' && (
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
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;