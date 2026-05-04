import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'in-nav-link active' : 'in-nav-link';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="in-navbar">
      <Link className="in-brand" to="/">
        <svg viewBox="0 0 24 24" fill="none" stroke="url(#g)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6c63ff"/>
              <stop offset="100%" stopColor="#a78bfa"/>
            </linearGradient>
          </defs>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
        iNotebook
      </Link>

      <button className="in-hamburger" onClick={() => setOpen(!open)}>☰</button>

      <div className={`in-nav-collapse ${open ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ul className="in-nav-links">
          <li><Link className={isActive('/')} to="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link className={isActive('/about')} to="/about" onClick={() => setOpen(false)}>About</Link></li>
        </ul>
        <div className="in-nav-actions">
          {!localStorage.getItem('token') ? (
            <>
              <Link className="btn-outline-in" to="/login">Login</Link>
              <Link className="btn-primary-in" to="/signup">Sign Up</Link>
            </>
          ) : (
            <button className="btn-danger-in" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
