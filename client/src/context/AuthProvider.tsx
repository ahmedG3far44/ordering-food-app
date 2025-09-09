import React, { useEffect, useState, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import request from "../utils/request";

export interface User {
  id: string;
  email: string;
  restaurantName: string;
  ownerName: string;
  phone: string;
  address: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  restaurantName: string;
  ownerName: string;
  phone: string;
  address: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  restaurant: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  pending: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const currentUser = (() => {
    const stored = localStorage.getItem("user");
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  })();

  const [user, setUser] = useState<User | null>(
    currentUser ? currentUser : null
  );
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token") || null
  );
  const [pending, setPending] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isAuthenticated = token ? true : false;

  const login = async (loginData: LoginCredentials) => {
    try {
      setPending(true);
      setError(null);
      const data = await request({
        path: "/auth/login",
        method: "POST",
        body: JSON.stringify(loginData),
        token: null,
      });
      if (data.success) {
        const { token: authToken, restaurant } =
          data.result as unknown as AuthResponse;
        setUser(restaurant);
        setToken(authToken);
        localStorage.setItem("user", JSON.stringify(restaurant));
        localStorage.setItem("token", authToken);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setPending(false);
    }
  };
  const register = async (registerData: RegisterCredentials) => {
    try {
      setPending(true);
      setError(null);
      const data = await request({
        path: "/auth/register",
        method: "POST",
        body: JSON.stringify(registerData),
        token: null,
      });
      if (data.success) {
        const { token: authToken, restaurant } =
          data.result as unknown as AuthResponse;
        setUser(restaurant);
        setToken(authToken);
        localStorage.setItem("user", JSON.stringify(restaurant));
        localStorage.setItem("token", authToken);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setPending(false);
    }
  };
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };
  const clearError = () => {
    setError(null);
  };

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser) as User);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        isAuthenticated,
        pending,
        error,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
