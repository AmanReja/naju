import axios from 'axios';

// 1. Create instance with default configurations
const api = axios.create({
  baseURL: import.meta.env.VITE_LOCAL_URL ,
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

console.log();

// 2. Request Interceptor: Attach Auth Token automatically
api.interceptors.request.use(
  (config) => {
    // Example: Retrieve JWT token from localStorage (or cookies/state)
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

// 3. Response Interceptor: Centralized Error Handling
api.interceptors.response.use(
  (response) => {
    // Return standard data directly if preferred
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized: Token expired or invalid
          console.error('Session expired. Logging out...');
          localStorage.removeItem('token');
          // Optional: window.location.href = '/login';
          break;

        case 403:
          console.error('Forbidden: You do not have permission.');
          break;

        case 404:
          console.error('Resource not found.');
          break;

        case 500:
          console.error('Internal server error. Please try again later.');
          break;

        default:
          console.error(data?.message || 'Something went wrong.');
      }
    } else if (error.request) {
      // Network error (no response received)
      console.error('Network error. Check your internet connection.');
    } else {
      console.error('Request setup error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default api;