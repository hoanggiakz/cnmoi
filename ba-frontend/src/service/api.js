import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend của bạn
  timeout: 10000,
});

// ==================
// REQUEST INTERCEPTOR
// ==================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==================
// RESPONSE INTERCEPTOR
// ==================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Token hết hạn / không hợp lệ
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
