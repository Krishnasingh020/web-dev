import axios, { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    console.log(`[Request Interceptor] Starting Request: ${config.method?.toUpperCase()} ${config.url}`);
    
    config.headers['X-Custom-Header'] = 'Nextjs-CRUD-Assignment';
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`[Response Interceptor] Received Response: ${response.status} from ${response.config.url}`);
    return response;
  },
  (error: AxiosError) => {
    // Handle errors globally
    console.error(`[Response Interceptor] Error Response:`, error);
    return Promise.reject(error);
  }
);

export default api;