import axios from "axios";

export const BASE_URL = "http://localhost:8080/api";

export const myAxios = axios.create({
  baseURL: BASE_URL,
});

export const privateAxios = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

privateAxios.interceptors.request.use(
  (config) => {
    const raw = localStorage.getItem("tokenData");
    if (raw) {
      let token = raw;
      try {
        token = JSON.parse(raw);
      } catch {
        token = raw;
      }
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);
