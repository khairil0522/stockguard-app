import axios from "axios";

// Create Axios instance with backend base URL
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Global unauthorized handler
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const token = localStorage.getItem("access_token");

        if (
            status === 401 &&
            token &&
            !error.config?.url?.includes("/auth/login")
        ) {
            localStorage.removeItem("access_token");

            window.dispatchEvent(
                new Event("auth:unauthorized")
            );
        }

        return Promise.reject(error);
    }
);

export default apiClient;