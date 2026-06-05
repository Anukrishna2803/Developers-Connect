import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for user on load
    const storedUser = localStorage.getItem('devconnect_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user data');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    // Mock login logic
    const mockUser = { id: 1, name: userData.name || 'Developer', email: userData.email, role: 'developer' };
    setUser(mockUser);
    localStorage.setItem('devconnect_user', JSON.stringify(mockUser));
  };

  const signup = (userData) => {
    // Mock signup logic
    const mockUser = { id: Date.now(), name: userData.name, email: userData.email, role: 'developer' };
    setUser(mockUser);
    localStorage.setItem('devconnect_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('devconnect_user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
