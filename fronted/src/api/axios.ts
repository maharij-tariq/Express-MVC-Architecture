import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:5005'
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token"); // or sessionStorage / cookie / auth store

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;