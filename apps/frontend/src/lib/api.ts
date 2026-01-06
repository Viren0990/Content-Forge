import axios from "axios";


const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  withCredentials: true, 
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.response.use(
  (response) => response, 
  async (error) => {
    const originalRequest = error.config;

    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; 

      try {
        console.log("Session expired. Attempting silent refresh...");

        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/auth/refresh-token`,
          {},
          { withCredentials: true } 
        );

        console.log("Refresh successful. Retrying original request.");
        
  
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Refresh failed. Redirecting to login.");
        globalThis.location.href = "/auth/signin";
        throw refreshError;
      }
    }

    throw error;
  }
);

export default api;