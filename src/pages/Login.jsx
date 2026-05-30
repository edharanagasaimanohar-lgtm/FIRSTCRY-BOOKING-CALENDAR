import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserCircle, FaUser, FaPhoneAlt, FaEnvelope, FaHome, FaIdBadge, FaLock, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { AppContext } from '../context/AppContext';
import '../styles/login.css';

export default function Login() {
  const { login, signupUser, isAuthenticated } = useContext(AppContext);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const redirectPath = searchParams.get('redirect') || '/dashboard';
  const [mode, setMode] = useState(location.pathname === '/login' ? 'login' : 'signup');
  const [signupForm, setSignupForm] = useState({
    username: '',
    name: '',
    phone: '',
    email: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath);
    }
  }, [isAuthenticated, navigate, redirectPath]);

  useEffect(() => {
    setMode(location.pathname === '/login' ? 'login' : 'signup');
    setError('');
  }, [location.pathname]);

  const validateEmail = (value) => /\S+@\S+\.\S+/.test(value);

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { username, name, phone, email, address, password, confirmPassword } = signupForm;
    if (!username.trim() || !name.trim() || !phone.trim() || !email.trim() || !address.trim() || !password || !confirmPassword) {
      setError('Please complete every field to create your account.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!validateEmail(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password and confirm password must match.');
      return;
    }

    setLoading(true);
    const result = await signupUser({
      username: username.trim(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      password
    });
    setLoading(false);

    if (!result.success) {
      setError(result.message || 'Unable to register. Please try again.');
      return;
    }

    navigate(redirectPath);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { username, password } = loginForm;
    if (!username.trim() || !password) {
      setError('Please provide both username and password.');
      return;
    }

    setLoading(true);
    const result = await login(username.trim(), password);
    setLoading(false);

    if (!result.success) {
      setError(result.message || 'Username or password is incorrect.');
      return;
    }

    navigate(redirectPath);
  };

  return (
    <div className="login-page signup-page">
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="section-container flex-center">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="glass-container login-card signup-card"
        >
          <div className="login-card-header text-center">
            <div className="signup-avatar-wrap">
              <FaUserCircle className="signup-avatar" />
            </div>
            <h2 className="login-card-title">
              {mode === 'signup' ? 'Create Your Parent Account' : 'Welcome Back'}
            </h2>
            <p className="login-card-subtitle">
              {mode === 'signup'
                ? 'Enter account details to book tour slots and manage your dashboard.'
                : 'Sign in with your username and password to continue.'}
            </p>
          </div>

          <div className="auth-mode-switch">
            <Link to="/signup" className={`mode-pill ${mode === 'signup' ? 'active' : ''}`}>
              Sign Up
            </Link>
            <Link to="/login" className={`mode-pill ${mode === 'login' ? 'active' : ''}`}>
              Login
            </Link>
          </div>

          {mode === 'signup' && (
            <div className="folder-grid">
              <div className="folder-card">
                <div className="folder-tab">01</div>
                <h4>Create account</h4>
                <p>Add username, contact info, and password.</p>
              </div>
              <div className="folder-card">
                <div className="folder-tab">02</div>
                <h4>Verify details</h4>
                <p>Complete your profile fields for dashboard access.</p>
              </div>
              <div className="folder-card">
                <div className="folder-tab">03</div>
                <h4>Book your slot</h4>
                <p>After signup, reserve your preferred tour time.</p>
              </div>
            </div>
          )}

          <form onSubmit={mode === 'signup' ? handleSignupSubmit : handleLoginSubmit} className="login-form mt-4">
            {mode === 'signup' ? (
              <>
                <div className="form-group">
                  <label className="form-label"><FaIdBadge /> Username</label>
                  <input
                    type="text"
                    name="username"
                    value={signupForm.username}
                    onChange={handleSignupChange}
                    placeholder="Choose a username"
                    className={`glass-input ${error && !signupForm.username.trim() ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaUser /> Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={signupForm.name}
                    onChange={handleSignupChange}
                    placeholder="Enter your full name"
                    className={`glass-input ${error && !signupForm.name.trim() ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaPhoneAlt /> Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={signupForm.phone}
                    onChange={(e) =>
                      setSignupForm((prev) => ({
                        ...prev,
                        phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                      }))
                    }
                    placeholder="10-digit mobile number"
                    className={`glass-input ${error && !/^[6-9]\d{9}$/.test(signupForm.phone) ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaEnvelope /> Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={signupForm.email}
                    onChange={handleSignupChange}
                    placeholder="hello@example.com"
                    className={`glass-input ${error && !validateEmail(signupForm.email) ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaHome /> Address</label>
                  <textarea
                    name="address"
                    value={signupForm.address}
                    onChange={handleSignupChange}
                    placeholder="Street, area, city"
                    className={`glass-input textarea-input ${error && !signupForm.address.trim() ? 'input-error' : ''}`}
                    rows="3"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaLock /> Password</label>
                  <input
                    type="password"
                    name="password"
                    value={signupForm.password}
                    onChange={handleSignupChange}
                    placeholder="Create a password"
                    className={`glass-input ${error && !signupForm.password ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaLock /> Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={signupForm.confirmPassword}
                    onChange={handleSignupChange}
                    placeholder="Repeat your password"
                    className={`glass-input ${error && !signupForm.confirmPassword ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label"><FaIdBadge /> Username</label>
                  <input
                    type="text"
                    name="username"
                    value={loginForm.username}
                    onChange={handleLoginChange}
                    placeholder="Enter your username"
                    className={`glass-input ${error && !loginForm.username.trim() ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label"><FaLock /> Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                    placeholder="Enter your password"
                    className={`glass-input ${error && !loginForm.password ? 'input-error' : ''}`}
                    disabled={loading}
                  />
                </div>
              </>
            )}

            {error && <span className="error-text mt-1">{error}</span>}

            <button
              type="submit"
              disabled={loading}
              className="glass-btn glass-btn-primary w-full justify-center login-submit-btn mt-3"
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner-icon" />
                  {mode === 'signup' ? ' Creating account...' : ' Signing in...'}
                </>
              ) : (
                <>
                  {mode === 'signup' ? 'Create Account' : 'Login'} <FaCheckCircle />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
