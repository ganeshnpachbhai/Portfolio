import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api/";

const ACCESS_KEY = "portfolio_access_token";
const REFRESH_KEY = "portfolio_refresh_token";

export const getAccessToken = () => localStorage.getItem(ACCESS_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

export const setTokens = (access, refresh) => {
  if (access) localStorage.setItem(ACCESS_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

export const login = async (username, password) => {
  const response = await axios.post(`${API_BASE_URL}auth/token/`, {
    username,
    password,
  });

  const { access, refresh } = response.data;
  setTokens(access, refresh);
  return response.data;
};

export const refreshToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error("No refresh token available");

  const response = await axios.post(`${API_BASE_URL}auth/token/refresh/`, {
    refresh,
  });

  const { access, refresh: newRefresh } = response.data;
  setTokens(access, newRefresh || refresh);
  return access;
};

export const fetchCurrentUser = async () => {
  const token = getAccessToken();
  if (!token) return null;

  const response = await axios.get(`${API_BASE_URL}auth/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

export const logout = () => {
  clearTokens();
};
