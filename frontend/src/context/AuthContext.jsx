import React, { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('cargoHubToken');
      const savedUser = localStorage.getItem('cargoHubUser');

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Validate token by getting profile
          const res = await api.get('/auth/profile');
          setUser(res.data);
          localStorage.setItem('cargoHubUser', JSON.stringify(res.data));
        } catch (err) {
          console.error('Session expired', err);
          logout();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data);
      localStorage.setItem('cargoHubToken', res.data.token);
      localStorage.setItem('cargoHubUser', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
      throw err;
    }
  };

  const register = async (name, email, password, phone, role = 'customer') => {
    setError(null);
    try {
      const res = await api.post('/api/auth/register', { name, email, password, phone, role });
      setUser(res.data);
      localStorage.setItem('cargoHubToken', res.data.token);
      localStorage.setItem('cargoHubUser', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cargoHubToken');
    localStorage.removeItem('cargoHubUser');
  };

  const updateProfile = async (name, phone, password) => {
    setError(null);
    try {
      const res = await api.put('/auth/profile', { name, phone, password });
      setUser(res.data);
      localStorage.setItem('cargoHubToken', res.data.token);
      localStorage.setItem('cargoHubUser', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Profile update failed.');
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        logout,
        updateProfile,
        setError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
