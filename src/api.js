import axios from "axios";
import { jwtDecode } from "jwt-decode"; // ✅ make sure this is installed

const API_BASE_URL = "http://172.16.227.173:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function isTokenExpired(token) {
  if (!token) return true;
  try {
    const decoded = jwtDecode(token);
    // decoded.exp is in seconds → convert to ms
    return decoded.exp * 1000 < Date.now();
  } catch (e) {
    console.error("JWT decode error:", e);
    return true;
  }
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token && !isTokenExpired(token)) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      localStorage.clear();
      window.location.href = "/unauthorized";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/unauthorized";
    }
    return Promise.reject(error);
  }
);

export default api;
