import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { login as loginApi, fetchCurrentUser, logout as logoutApi, getAccessToken } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const initAuth = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const userData = await fetchCurrentUser();
      setUser(userData);
    } catch (err) {
      console.error("Auth initialization failed:", err);
      logoutApi();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  const loginUser = async (username, password) => {
    await loginApi(username, password);
    const userData = await fetchCurrentUser();
    setUser(userData);
    return userData;
  };

  const logoutUser = () => {
    logoutApi();
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user && user.is_staff,
    isLoading: loading,
    loginUser,
    logoutUser,
    refreshUser: initAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
