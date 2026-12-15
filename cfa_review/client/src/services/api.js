import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "http://localhost:5001/api").replace(/\/$/, "");
const api = axios.create({ baseURL, timeout: 15000, headers: { "Content-Type": "application/json" } });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && localStorage.getItem("token")) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  return Promise.reject(error);
});
export default api;
