import axios from "axios";

const BASE_URL = "http://localhost:6600/api/";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// FIX: let axios set Content-Type automatically for FormData
// Do NOT set Content-Type manually — axios needs to set the boundary for multipart
axiosInstance.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export default axiosInstance;