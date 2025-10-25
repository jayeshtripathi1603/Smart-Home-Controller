import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem('sh_user');

  const handleLogout = () => {
    localStorage.removeItem('sh_user');
    navigate('/');
  };

  return (
    <nav style={{
      padding: '10px 18px',
      background: '#111827',
      color: '#fff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link to="/dashboard" style={{ color: '#60a5fa', fontWeight: 700, textDecoration: 'none' }}>
          SmartHome
        </Link>
        <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>
          Dashboard
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {username ? (
          <>
            <span style={{ color: '#d1d5db' }}>{username}</span>
            <button onClick={handleLogout} style={{
              padding: '6px 10px',
              borderRadius: 6,
              border: 'none',
              cursor: 'pointer'
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
            <Link to="/signup" style={{ color: '#fff', textDecoration: 'none' }}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
