import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../App.jsx'; // Adjust path if needed

const API_BASE = '/api'; // Use proxy for Vite (or 'http://localhost:5001/api' if no proxy)

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { username, password });
      // Backend returns { access_token: "..." } – adapt to your context
      // If context expects token & user, you can derive user from username or add backend support
      login(res.data.access_token, { username }); // Pass token and basic user info
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.msg || err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Login to SmartBuy</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username (e.g., admin)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-300 rounded"
            required
          />
          <input
            type="password"
            placeholder="Password (e.g., admin123)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-300 rounded"
            required
          />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>
        {error && <p className="mt-4 text-red-600 text-center">{error}</p>}
        <p className="mt-4 text-center text-sm text-gray-600">
          Demo: admin/admin123 or user/user123
        </p>
        <p className="mt-4 text-center">
          <Link to="/products" className="text-blue-600 hover:underline">Skip to Products</Link>
        </p>
      </div>
    </div>
  );
}