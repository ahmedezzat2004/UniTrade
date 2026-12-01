import axios from "axios";

export const tokenHelper = {
  get: () => localStorage.getItem("unitrade_token"),
  set: (token) => localStorage.setItem("unitrade_token", token),
  clear: () => localStorage.removeItem("unitrade_token")
};

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api" });
api.interceptors.request.use((config) => {
  const token = tokenHelper.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) tokenHelper.clear();
    return Promise.reject(error);
  }
);
export default api;
