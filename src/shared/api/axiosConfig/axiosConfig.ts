import axios, { type AxiosInstance } from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

export const $authApi: AxiosInstance = axios.create({
  baseURL,
});

$authApi.interceptors.request.use((config) => {
  config.headers.Authorization = "Bearer " + localStorage.getItem("token")
  return config;
})

export const $api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});
