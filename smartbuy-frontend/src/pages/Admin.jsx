import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../App';

const API_BASE = 'http://localhost:5001/api';

export default function Admin() {
  const [message, setMessage] = useState('');
  const [schedule, setSchedule] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  if (user !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <Link to="/products" className="text-blue-600 hover:underline">Back to Products</Link>
        </div>
      </div>
    );
  }

  const triggerScrape = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await axios.post(`${API_BASE}/admin/scrape`);
      setMessage(res.data.message || 'Scraping triggered!');
    } catch (err) {
      setMessage(`Error: ${err.response?.data?.error || 'Failed to trigger scrape'}`);
    } finally {
      setLoading(false);
    }
  };

  const setScheduleHandler = async () => {
    if (!schedule) return setMessage('Enter a schedule first');
    setLoading(true);
    setMessage('');
    try {
      const res = await axios.post(`${API_BASE}/admin/schedule`, { schedule });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(`Error: ${err.response?.data?.error || 'Failed to set schedule'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <Link to="/products" className="text-blue-600 hover:underline mb-4 inline-block">← Back to Products</Link>
        <button onClick={triggerScrape} disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded mb-4 hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Loading...' : 'Trigger Scrape'}
        </button>
        <div className="space-y-2">
          <input type="text" placeholder="Schedule (e.g., 'daily')" value={schedule} onChange={(e) => setSchedule(e.target.value)} className="w-full p-2 border border-gray-300 rounded" />
          <button onClick={setScheduleHandler} disabled={loading || !schedule} className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 disabled:opacity-50">
            Set Schedule
          </button>
        </div>
        {message && <div className={`mt-4 p-3 rounded ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{message}</div>}
      </div>
    </div>
  );
}