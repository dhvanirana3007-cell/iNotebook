import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ showAlert }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const json = await response.json();
    if (json.success) {
      localStorage.setItem('token', json.authtoken);
      navigate("/");
      showAlert("Logged in successfully", "success");
    } else {
      showAlert("Invalid credentials", "danger");
    }
  };

  const onChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="subtitle">Sign in to access your notes</p>
        <form onSubmit={handleSubmit}>
          <div className="in-form-group">
            <label htmlFor="email">Email</label>
            <input className="in-form-control" type="email" id="email" name="email"
              value={credentials.email} onChange={onChange} placeholder="you@example.com" required />
          </div>
          <div className="in-form-group">
            <label htmlFor="password">Password</label>
            <input className="in-form-control" type="password" id="password" name="password"
              value={credentials.password} onChange={onChange} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary-in" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
            Sign In
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
