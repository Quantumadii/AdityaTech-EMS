import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LoginDashboard from './components/LoginDashboard';
import Login from './components/Login';
import './App.css';

export default function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState({ role: '', email: '' });

  const handleLoginAction = (role, email) => {
    setUser({ role, email });
    setView('dashboard');
  };

  return (
    <div className="bg-light min-vh-100">
      <Navbar view={view} setView={setView} />

      {view === 'home' && (
        <div className="container hero-section">
          <h1 className="display-2 fw-bold">Welcome to <span className="text-primary">AdityaTech</span></h1>
          <p className="lead text-muted mb-4">Innovation & Efficiency Combined.</p>
          <button className="btn btn-primary btn-lg px-5 shadow mt-2" onClick={() => setView('login')}>Get Started</button>
        </div>
      )}

      {view === 'login' && <Login onLogin={handleLoginAction} />}
      {view === 'dashboard' && <LoginDashboard role={user.role} email={user.email} />}
    </div>
  );
}