
import React, { createContext, useContext, useState } from 'react';
import { login as apiLogin } from '../api/login';

interface AuthContextType {
  token: string | null;
  loginAndSetToken: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  loginAndSetToken: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));

  const loginAndSetToken = async (username: string, password: string) => {
    const token = await apiLogin(username, password);
    setToken(token);
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ token, loginAndSetToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
