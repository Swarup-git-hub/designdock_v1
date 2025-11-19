import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Menu, X, User, LogOut } from 'lucide-react'
import './Layout.css'

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleLogout = () => {
    logout()
    closeMenu()
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-text">DesignDock</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/free-designs" 
              className={`nav-link ${isActive('/free-designs') ? 'active' : ''}`}
            >
              Free Designs
            </Link>
            <Link 
              to="/clones" 
              className={`nav-link ${isActive('/clones') ? 'active' : ''}`}
            >
              Clones
            </Link>
            {isAuthenticated && (
              <Link 
                to="/upload" 
                className={`nav-link ${isActive('/upload') ? 'active' : ''}`}
              >
                Upload
              </Link>
            )}
          </nav>

          {/* Auth Section */}
          <div className="auth-section">
            {isAuthenticated ? (
              <div className="user-menu">
                <span className="user-name">
                  <User size={20} />
                  {user?.name}
                </span>
                <button onClick={handleLogout} className="logout-btn">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-outline">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="mobile-overlay" onClick={closeMenu}>
          <nav className="mobile-nav" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-nav-header">
              <span className="logo-text">DesignDock</span>
              <button 
                className="close-btn"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="mobile-nav-links">
              <Link 
                to="/" 
                className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link 
                to="/free-designs" 
                className={`mobile-nav-link ${isActive('/free-designs') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Free Designs
              </Link>
              <Link 
                to="/clones" 
                className={`mobile-nav-link ${isActive('/clones') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Clones
              </Link>
              {isAuthenticated && (
                <Link 
                  to="/upload" 
                  className={`mobile-nav-link ${isActive('/upload') ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  Upload
                </Link>
              )}
            </div>

            <div className="mobile-auth">
              {isAuthenticated ? (
                <div className="mobile-user-info">
                  <div className="user-info">
                    <User size={20} />
                    <span>{user?.name}</span>
                  </div>
                  <button onClick={handleLogout} className="btn btn-outline">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="mobile-auth-buttons">
                  <Link to="/login" className="btn btn-outline" onClick={closeMenu}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn btn-primary" onClick={closeMenu}>
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout
