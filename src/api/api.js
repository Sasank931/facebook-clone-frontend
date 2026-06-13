import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080"
});

api.interceptors.request.use((config) => {
    console.log("REQUEST URL:", config.baseURL + config.url);
    console.log("REQUEST DATA:", config.data);
    return config;
});

export default api;