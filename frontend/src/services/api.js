import axios from "axios";

const api = axios.create({
  baseURL: "https://mkcloud-production-dc1a508a.up.railway.app",
});

export default api;
