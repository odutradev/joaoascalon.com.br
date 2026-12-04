import axios from "axios";

import defaultConfig from "@assets/config/default";

const api = axios.create({
  baseURL: defaultConfig.baseURL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_CONTROL_ACCESS}`,
    "Content-Type": "application/json"
  }
});

export default api;
