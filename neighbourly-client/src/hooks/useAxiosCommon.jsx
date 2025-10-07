import axios from "axios";

const useAxiosCommon = () => {
  const axiosCommon = axios.create({
    baseURL: import.meta.env.VITE_API_URL, // This should use your API URL
  });

  // Add request interceptor if needed
  axiosCommon.interceptors.request.use(
    (config) => {
      // Add auth tokens or other headers here
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Add response interceptor if needed
  axiosCommon.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  axiosCommon.interceptors.response.use(
    (response) => {
      console.log('Response received:', response.status, response.config.url);
      return response;
    },
    (error) => {
      console.error('Response error:', error.response?.status, error.message);
      return Promise.reject(error);
    }
  );

  // useAxiosCommon.js - temporary fix
axiosCommon.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.status, response.config.url);
    return response;
  },
  (error) => {
    // Comment out this line to avoid console spam
    // console.error('Response error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

// useAxiosCommon.js - prevent console spam
axiosCommon.interceptors.response.use(
  (response) => {
    // Only log successful responses in development
    if (import.meta.env.DEV) {
      console.log('API Success:', response.status, response.config.url);
    }
    return response;
  },
  (error) => {
    // Only log errors if they're not connection refused errors
    if (error.code !== 'ERR_NETWORK' && error.message !== 'Network Error') {
      console.error('API Error:', error.response?.status, error.message);
    }
    return Promise.reject(error);
  }
);

  return axiosCommon;
};

export default useAxiosCommon;