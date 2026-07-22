import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('luminary_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await authService.getProfile();
      if (res.success) {
        setUser(res.user);
      } else {
        localStorage.removeItem('luminary_token');
        setUser(null);
      }
    } catch (error) {
      console.warn('Session verification failed:', error.message);
      localStorage.removeItem('luminary_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    if (res.success && res.token) {
      localStorage.setItem('luminary_token', res.token);
      setUser(res.user);
    }
    return res;
  };

  const signup = async (userData) => {
    const res = await authService.signup(userData);
    if (res.success && res.token) {
      localStorage.setItem('luminary_token', res.token);
      setUser(res.user);
    }
    return res;
  };

  const googleLogin = async (googlePayload) => {
    const res = await authService.googleLogin(googlePayload);
    if (res.success && res.token) {
      localStorage.setItem('luminary_token', res.token);
      setUser(res.user);
    }
    return res;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('luminary_token');
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const res = await authService.updateProfile(profileData);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      signup,
      googleLogin,
      logout,
      updateProfile,
      isAuthenticated: !!user,
      isAuthor: user && (user.role === 'author' || user.role === 'admin'),
      isAdmin: user && user.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
