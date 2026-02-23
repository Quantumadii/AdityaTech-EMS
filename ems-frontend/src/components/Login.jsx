import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: pass })
      });

      if (response.ok) {
        const data = await response.json();
        onLogin(data.role, data.email);
      } else {
        alert("Invalid Email or Password!");
      }
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="container mt-5 hero-section">
      <div className="col-md-4 card p-4 shadow-lg border-0 rounded-4">
        <h3 className="text-center mb-4 fw-bold text-primary">Portal Login</h3>
        <form onSubmit={handleSubmit}>
          <input type="email" className="form-control mb-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" className="form-control mb-4 py-2" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} required />
          <button className="btn btn-primary w-100 py-2 fw-bold shadow-sm">Sign In</button>
        </form>
      </div>
    </div>
  );
}