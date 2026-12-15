import axios from "axios";
import userAuthStore from "../store/authStore";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Request interceptor
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("nexus_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Response interceptor
api.interceptors.response.use(
    (response) => response,

    (error) => {
        const url = error.config?.url;

        const isAuthRequest =
            url === "/auth/login" ||
            url === "/auth/register";

        if (
            error.response?.status === 401 &&
            !isAuthRequest
        ) {
            userAuthStore.getState().logout();

            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;