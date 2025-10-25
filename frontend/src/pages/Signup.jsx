import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert('Enter both username and password');
      return;
    }
    try {
      setLoading(true);
      await axios.post('/api/users/signup', { username, password });
      alert('Account created. Please login.');
      navigate('/');
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || 'Signup failed';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 420, margin: '40px auto' }}>
      <h2>Create account</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          style={{ width: '100%', padding: 10, marginBottom: 10 }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          style={{ width: '100%', padding: 10, marginBottom: 14 }}
        />
        <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
          {loading ? 'Creating...' : 'Sign up'}
        </button>
      </form>
    </div>
  );
}
