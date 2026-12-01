import React, { createContext, useContext, useEffect, useState } from "react";
import { tokenHelper } from "../services/api";
import * as authApi from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tokenHelper.get()) {
      setLoading(false);
      return;
    }
    authApi.me()
      .then((response) => setUser(response.data))
      .catch(() => tokenHelper.clear())
      .finally(() => setLoading(false));
  }, []);

  async function login(data) {
    const response = await authApi.login(data);
    tokenHelper.set(response.data.token);
    setUser(response.data.user);
    return response.data.user;
  }

  async function register(data) {
    const response = await authApi.register(data);
    tokenHelper.set(response.data.token);
    setUser(response.data.user);
    return response.data.user;
  }

  function logout() {
    tokenHelper.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
