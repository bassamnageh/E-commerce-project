// src/axiosInstance.js
import axios from "axios";


const axiosInstance = axios.create({
  baseURL: "https://ecommerce.routemisr.com/api/v1",
});


axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
