// src/api/Service.js
import axios from "axios";
import store from "../store";

console.log("Modo:", import.meta.env.MODE);
console.log("VITE_MODULE:", import.meta.env.VITE_MODULE);

const BASE_URL = import.meta.env.VITE_MODULE;

console.log("BASE_URL final:", BASE_URL);

const API = axios.create({
  baseURL: BASE_URL,
});

API.interceptors.request.use(
  (config) => {
    const token = store.state.seguridad?.token;
    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
