import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo">
          <NavLink 
            to="/" 
            className="logo-link"
            onClick={closeMenu}
          >
            <span className="logo-icon">🌾</span>
            <span className="logo-text">Sugarcane Platform</span>
          </NavLink>
        </div>

        {/* Desktop Navigation Menu */}
        <div className="navbar-menu">
          <ul className="navbar-nav">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  isActive ? 'nav-link active' : 'nav-link'
                }
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/factories" 
                className={({ isActive }) => 
                  isActive ? 'nav-link active' : 'nav-link'
                }
                onClick={closeMenu}
              >
                Factories
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => 
                  isActive ? 'nav-link active' : 'nav-link'
                }
                onClick={closeMenu}
              >
                About Us
              </NavLink>
            </li>
          </ul>
          
          {/* Auth Button */}
          <div className="navbar-auth">
            <NavLink 
              to="/login" 
              className="auth-button"
              onClick={closeMenu}
            >
              Login / Sign Up
            </NavLink>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink 
            to="/factories" 
            className={({ isActive }) => 
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
            onClick={closeMenu}
          >
            Factories
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
            onClick={closeMenu}
          >
            About Us
          </NavLink>
          <NavLink 
            to="/login" 
            className="mobile-auth-button"
            onClick={closeMenu}
          >
            Login / Sign Up
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;