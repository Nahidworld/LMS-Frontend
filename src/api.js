// import axios from "axios";
// import { jwtDecode } from "jwt-decode"; // ✅ make sure this is installed

// const API_BASE_URL = "http://localhost:8080/api";

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });
// const token = "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiVVNFUiIsInVzZXJJZCI6NSwiZW1haWwiOiJ0ZXN0dXNlckBleGFtcGxlLmNvbSIsInN1YiI6InRlc3R1c2VyIiwiaXNzIjoiTGlicmFyeU1hbmFnZW1lbnRTeXN0ZW0iLCJhdWQiOiJMaWJyYXJ5VXNlcnMiLCJpYXQiOjE3NTU2Nzk1MzAsImV4cCI6MTc1NTY4MzEzMH0.SSeWXD-hD1ybLIbSBzo3HYjFpUpN_UT01QO0B4zcg_U";

// function isTokenExpired(token) {
//   if (!token) return true;
//   try {
//     const decoded = jwtDecode(token);
//     // decoded.exp is in seconds → convert to ms
//     return decoded.exp * 1000 < Date.now();
//   } catch (e) {
//     console.error("JWT decode error:", e);
//     return true;
//   }
// }

// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");

//     if (token && !isTokenExpired(token)) {
//       config.headers.Authorization = `Bearer ${token}`;
//     } else {
//       localStorage.clear();
//       window.location.href = "/unauthorized";
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/unauthorized";
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;


import axios from 'axios';

// Replace this with your real base URL
const API_BASE_URL = 'http://localhost:8080/api';

// Get JWT token from localStorage or any auth store
// const token = "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiVVNFUiIsInVzZXJJZCI6NSwiZW1haWwiOiJ0ZXN0dXNlckBleGFtcGxlLmNvbSIsInN1YiI6InRlc3R1c2VyIiwiaXNzIjoiTGlicmFyeU1hbmFnZW1lbnRTeXN0ZW0iLCJhdWQiOiJMaWJyYXJ5VXNlcnMiLCJpYXQiOjE3NTU1MjEyODMsImV4cCI6MTc1NTUyNDg4M30.JiWnfJ1nbagpriQu0-n29jsMe7AFTeVRp64mjo6kBAg";
const token = "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiQURNSU4iLCJ1c2VySWQiOjQsImVtYWlsIjoiY2hhcmxpZS53aWxzb25AZW1haWwuY29tIiwic3ViIjoiYWRtaW4iLCJpc3MiOiJMaWJyYXJ5TWFuYWdlbWVudFN5c3RlbSIsImF1ZCI6IkxpYnJhcnlVc2VycyIsImlhdCI6MTc1NTY4MTk2MiwiZXhwIjoxNzU1Njg1NTYyfQ.3vSrf6yPAQ29Ys9km64biWMrVhGVaaUUpLGgnspVugs";
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${token}`,  // Send token with every request
    'Content-Type': 'application/json',
  },
});

export default api;