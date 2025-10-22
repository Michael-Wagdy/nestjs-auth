import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

export const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth tokens
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for handling 401 errors and token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { 
      _retry?: boolean;
      _isRetry?: boolean;
    };

    // If error is not 401 or we've already retried, reject
    if (error.response?.status !== 401 || !originalRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    // Mark this request as already being retried
    originalRequest._retry = true;

    try {
      // Get refresh token
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      // Request new access token
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/refresh`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${refreshToken}`,
          },
        }
      );

      // Update tokens
      const { token: newToken } = response.data;
      localStorage.setItem('token', newToken);

      // Update the Authorization header for the original request
      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
      }

      // Retry the original request with the new token
      return apiClient(originalRequest);
    } catch (refreshError) {
      console.error('Unable to refresh token:', refreshError);
      
      // Clear tokens and redirect to login on refresh failure
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      
      // Only redirect if not already on the login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
      
      return Promise.reject(refreshError);
    }
  }
);

export default apiClient;