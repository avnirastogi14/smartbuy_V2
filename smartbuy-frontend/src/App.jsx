import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import ProductList from './components/ProductList.jsx';  // Adjust path if in pages/
import './App.css';  // Or index.css for Tailwind

// Simple AuthContext (expand as needed)
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

function App() {
  const [auth, setAuth] = useState({ token: localStorage.getItem('token'), user: null });

  const login = (token, user) => {
    localStorage.setItem('token', token);
    setAuth({ token, user });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAuth({ token: null, user: null });
  };

  const value = { auth, login, logout };

  return (
    <Router>
      <AuthContext.Provider value={value}>
        <div className="App">
          <Routes>
            <Route 
              path="/" 
              element={auth.token ? <Navigate to="/products" /> : <Login />} 
            />
            <Route 
              path="/products" 
              element={auth.token ? <ProductList /> : <Navigate to="/" />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </AuthContext.Provider>
    </Router>
  );
}

export default App;