
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  login: string;
  email: string;
  birthDate: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (data: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Inicialização "Lazy" para ler o localStorage IMEDIATAMENTE antes do primeiro render
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('edu_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem('edu_user');
  });

  const login = (data: User) => {
    localStorage.setItem('edu_user', JSON.stringify(data));
    setUser(data);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('edu_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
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
