import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes, FaSchool, FaCalendarAlt, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { AppContext } from '../../context/AppContext';
import '../../styles/navbar.css';

export default function Navbar() {
  const { theme, toggleTheme, isAuthenticated, logout, userPhone, userProfile } = useContext(AppContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Track scroll position to adjust blur/transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Dynamically assemble navigation link categories
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Centres', path: '/centres' },
    { name: 'Book Tour', path: '/booking' },
    ...(isAuthenticated ?
      [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Booked Slots', path: '/booked-slots' },
        { name: 'Account', path: '/account' }
      ]
      : [
          { name: 'Sign Up', path: '/signup' },
          { name: 'Login', path: '/login' }
        ]
    )
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`glass-navbar ${isScrolled ? 'scrolled' : ''}`}
      >
        <div className="nav-container">
          <Link to="/" className="nav-logo" aria-label="FirstCry Intellitots Home">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="logo-icon-container"
            >
              <FaSchool className="logo-icon" />
            </motion.div>
            <span className="logo-text">
              FirstCry <span className="logo-highlight">Intellitots</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-desktop">
            <ul className="nav-links">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link 
                      to={link.path} 
                      className={`nav-link ${isActive ? 'active' : ''}`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span 
                          layoutId="activeNavIndicator"
                          className="nav-active-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Quick Actions */}
            <div className="nav-actions">
              <button 
                onClick={toggleTheme} 
                className="theme-toggle-btn"
                aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                {theme === 'light' ? <FaMoon className="theme-icon moon" /> : <FaSun className="theme-icon sun" />}
              </button>
              
              {isAuthenticated ? (
                /* Authenticated Profile Pill */
                <div className="auth-profile-pill glass-container">
                  <FaUser className="pill-user-icon text-blue" />
                  <span className="profile-phone-digits">
                    {userProfile?.username || `+91 ${userPhone.slice(0, 3)}***${userPhone.slice(-3)}`}
                  </span>
                  <button 
                    onClick={logout} 
                    className="logout-btn-header" 
                    title="Sign Out"
                    aria-label="Sign Out"
                  >
                    <FaSignOutAlt />
                  </button>
                </div>
              ) : (
                /* Guest quick visit CTA */
                <Link to="/booking" className="glass-btn glass-btn-primary nav-cta">
                  <FaCalendarAlt /> Book Tour
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Actions */}
          <div className="nav-mobile-trigger">
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn mr-4"
              aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <FaMoon className="theme-icon moon" /> : <FaSun className="theme-icon sun" />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="mobile-menu-btn"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sliding Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.1, duration: 0.4 }}
              className="mobile-sidebar glass-container"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-sidebar-header">
                <span className="logo-text text-xl">Menu</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="close-sidebar-btn"
                >
                  <FaTimes />
                </button>
              </div>

              <ul className="mobile-nav-links">
                {navLinks.map((link, idx) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.li 
                      key={link.path}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link 
                        to={link.path} 
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  );
                })}
                {isAuthenticated && (
                  <motion.li
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: navLinks.length * 0.05 }}
                  >
                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }} 
                      className="mobile-nav-link text-red logout-mobile-trigger"
                    >
                      Sign Out <FaSignOutAlt />
                    </button>
                  </motion.li>
                )}
              </ul>

              <div className="mobile-sidebar-footer">
                {isAuthenticated ? (
                  <div className="mobile-auth-label text-center mb-4">
                    Logged in as: <strong>+91 {userPhone}</strong>
                  </div>
                ) : (
                  <Link to="/booking" className="glass-btn glass-btn-primary w-full justify-center">
                    <FaCalendarAlt /> Book Visit Now
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
