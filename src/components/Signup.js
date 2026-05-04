import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signup = ({ showAlert }) => {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (credentials.password !== credentials.cpassword) {
      showAlert("Passwords do not match", "danger");
      return;
    }
    const { name, email, password } = credentials;
    const response = await fetch("http://localhost:5000/api/auth/createUser", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const json = await response.json();
    if (json.success) {
      localStorage.setItem('token', json.authtoken);
      navigate("/");
      showAlert("Account created successfully", "success");
    } else {
      showAlert("Invalid credentials", "danger");
    }
  };

  const onChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="subtitle">Start organizing your notes today</p>
        <form onSubmit={handleSubmit}>
          <div className="in-form-group">
            <label>Name</label>
            <input className="in-form-control" type="text" name="name"
              value={credentials.name} onChange={onChange} placeholder="Your name" required />
          </div>
          <div className="in-form-group">
            <label>Email</label>
            <input className="in-form-control" type="email" name="email"
              value={credentials.email} onChange={onChange} placeholder="you@example.com" required />
          </div>
          <div className="in-form-group">
            <label>Password</label>
            <input className="in-form-control" type="password" name="password"
              value={credentials.password} onChange={onChange} placeholder="Min. 5 characters" minLength={5} required />
          </div>
          <div className="in-form-group">
            <label>Confirm Password</label>
            <input className="in-form-control" type="password" name="cpassword"
              value={credentials.cpassword} onChange={onChange} placeholder="Repeat password" minLength={5} required />
          </div>
          <button type="submit" className="btn-primary-in" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
            Create Account
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
