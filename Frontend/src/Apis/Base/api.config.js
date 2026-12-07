import axios from "axios";
import { getAccessToken } from "../../Helpers/Auth/tokens";
import handleErrors from "../Interceptors/errors.interceptor";
import env from "../../config/env";

const url = env.VITE_API_URL;

const api = axios.create({
  baseURL: url,
  timeout: url?.includes("localhost") ? 10000 : 60000,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (error) => handleErrors({ error, apiInstance: api }),
);

export default api;
