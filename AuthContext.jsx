import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Axios instance with auth header
  const api = axios.create({
    baseURL: BACKEND_URL,
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });

  // Fetch current user
  const fetchUser = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get('/api/auth/me');
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      // Token invalid, clear it
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Login
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/auth/login`, {
        email,
        password
      });
      
      const newToken = response.data.access_token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      
      // Fetch user data
      await fetchUser();
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Login failed'
      };
    }
  };

  // Signup
  const signup = async (email, password, name) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/auth/signup`, {
        email,
        password,
        name
      });
      
      const newToken = response.data.access_token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      
      // Fetch user data
      await fetchUser();
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Signup failed'
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // Check chapter access
  const hasChapterAccess = (chapterId) => {
    if (!user) return false;
    if (user.is_premium) return true;
    return user.chapters_unlocked?.includes(chapterId) || false;
  };

  // Create checkout session
  const createCheckout = async () => {
    try {
      const origin = window.location.origin;
      const response = await api.post('/api/payment/create-checkout', {}, {
        headers: {
          'origin': origin
        }
      });
      
      return {
        success: true,
        url: response.data.url
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to create checkout'
      };
    }
  };

  // Poll payment status
  const checkPaymentStatus = async (sessionId) => {
    try {
      const response = await api.get(`/api/payment/status/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to check payment status:', error);
      return null;
    }
  };

  const value = {
    user,
    loading,
    token,
    login,
    signup,
    logout,
    hasChapterAccess,
    createCheckout,
    checkPaymentStatus,
    refreshUser: fetchUser,
    api
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;
