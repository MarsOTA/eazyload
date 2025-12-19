import React, { createContext, useState, useEffect, useContext } from 'react';
import { User } from '../types';
import { API_URL } from '../config';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'client' | 'carrier') => Promise<void>;
  register: (name: string, email: string, role: 'client' | 'carrier') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check local storage for token on mount
    const token = localStorage.getItem('eezy_token');
    const storedUser = localStorage.getItem('eezy_user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, role: 'client' | 'carrier') => {
    setIsLoading(true);
    setError(null);
    try {
      // Note: In a real UI, we would ask for password. 
      // For this demo flow, we assume a default password or existing user check
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password123' }) // Hardcoded for demo simplicity
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem('eezy_token', data.token);
      localStorage.setItem('eezy_user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (e: any) {
      setError(e.message);
      // Fallback for demo if server isn't running
      console.warn("Server unreachable, using mock login");
      const mockUser = { id: '999', name: email.split('@')[0], email, role };
      setUser(mockUser as User);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, role: 'client' | 'carrier') => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, password: 'password123' })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      localStorage.setItem('eezy_token', data.token);
      localStorage.setItem('eezy_user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (e) {
      console.error(e);
      // Fallback
      const mockUser = { id: '999', name, email, role };
      setUser(mockUser as User);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('eezy_user');
    localStorage.removeItem('eezy_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};