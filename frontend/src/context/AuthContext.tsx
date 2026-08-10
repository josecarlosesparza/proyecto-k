import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "@/services/api";

interface UserRole {
  id: number;
  name: string;
}

export interface AuthUser {
  id: number;
  name: string;
  last_name?: string;
  email: string;
  role?: UserRole | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;

  setAuthenticatedUser: (
    user: AuthUser,
    token: string,
  ) => void;

  logout: () => Promise<void>;

  refreshUser: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const TOKEN_KEY = "auth_token";

const AuthContext =
  createContext<AuthContextValue | null>(null);

export const AuthProvider = ({
  children,
}: AuthProviderProps) => {
  const [user, setUser] =
    useState<AuthUser | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.get<{
        user: AuthUser;
      }>("/me");

      setUser(response.data.user);
    } catch (error) {
      console.error(
        "No fue posible recuperar la sesión:",
        error,
      );

      localStorage.removeItem(TOKEN_KEY);

      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const setAuthenticatedUser = (
    authenticatedUser: AuthUser,
    token: string,
  ) => {
    localStorage.setItem(
      TOKEN_KEY,
      token,
    );

    setUser(authenticatedUser);
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.error(
        "Error cerrando sesión:",
        error,
      );
    } finally {
      localStorage.removeItem(TOKEN_KEY);

      setUser(null);
    }
  };

  const isAuthenticated = user !== null;

  const isAdmin =
    user?.role?.name === "Administrador";

  const value: AuthContextValue = {
    user,
    isAuthenticated,
    isAdmin,
    isLoading,
    setAuthenticatedUser,
    logout,
    refreshUser,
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
    throw new Error(
      "useAuth debe utilizarse dentro de AuthProvider.",
    );
  }

  return context;
};