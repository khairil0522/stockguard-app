import axios from "axios";

// Create Axios instance with backend base URL
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Global response handler
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const token = localStorage.getItem("access_token");

        // Handle unauthorized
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

        // Handle service unavailable
        const isServiceUnavailable =
            status === 503 ||
            (
                !error.response &&
                !axios.isCancel(error) &&
                [
                    "ERR_NETWORK",
                    "ECONNABORTED",
                    "ETIMEDOUT",
                ].includes(error.code)
            );

        if (
            isServiceUnavailable &&
            window.location.pathname !== "/503"
        ) {
            window.location.replace("/503");
        }

        return Promise.reject(error);
    }
);

export default  apiClient;