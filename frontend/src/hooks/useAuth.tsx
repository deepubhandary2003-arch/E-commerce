import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User, AuthState, LoginCredentials, RegisterData } from '@/types';
import { authService } from '@/lib/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  adminLogin: (credentials: LoginCredentials) => Promise<void>;
  vendorLogin: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = authService.getToken();
    const user = authService.getCurrentUser();
    
    if (token && user) {
      setAuthState({
        user,
        token,
        isAuthenticated: true,
      });
    }
    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const { user, token } = await authService.login(credentials);
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
  };

  const register = async (data: RegisterData) => {
    const { user, token } = await authService.register(data);
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
  };

  const adminLogin = async (credentials: LoginCredentials) => {
    const { user, token } = await authService.adminLogin(credentials);
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
  };

  const vendorLogin = async (credentials: LoginCredentials) => {
    const { user, token } = await authService.vendorLogin(credentials);
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
  };

  const logout = () => {
    authService.logout();
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        adminLogin,
        vendorLogin,
        logout,
        loading,
      }}
    >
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