import React from 'react';

export default function Navbar({ view, setView }) {
  return (
    <nav className="navbar navbar-light bg-white border-bottom px-4 sticky-top">
      <div className="container-fluid">
        <div className="d-flex align-items-center" onClick={() => setView('home')} style={{cursor: 'pointer'}}>
          <div className="logo-circle me-2">at</div>
          <span className="fw-bold fs-5">AdityaTech</span>
        </div>
        <button className="btn btn-primary btn-sm rounded-pill px-4 shadow-sm" 
          onClick={() => view === 'dashboard' ? setView('home') : setView('login')}>
          {view === 'dashboard' ? 'Logout' : 'Login'}
        </button>
      </div>
    </nav>
  );
}