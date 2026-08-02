import axios from "axios";
import { toast } from "react-toastify";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global handling for network/server failures only - form-level validation
// errors (4xx) are already surfaced via each component's own catch block.
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response || error.response.status >= 500) {
      toast.error("Something went wrong. Please try again.");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
