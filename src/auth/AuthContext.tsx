import React, { createContext, useContext, useEffect, useState } from 'react';
import { API_URL } from './../api';

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('jwt'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function validate() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_URL}/api/v1/auth/whoami`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          setToken(null);
          localStorage.removeItem('jwt');
        }
      } catch {
        setToken(null);
        localStorage.removeItem('jwt');
      }
      setLoading(false);
    }
    validate();
  }, [token]);

  const login = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem('jwt', newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('jwt');
  };

  return (
    <AuthContext.Provider value={{ token, isAuthenticated: !!token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
