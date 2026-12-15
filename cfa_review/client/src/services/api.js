import axios from "axios";

const baseURL = ("https://server-two-nu-26.vercel.app/api").replace(/\/$/, "");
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
