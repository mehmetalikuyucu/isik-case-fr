import axios from "axios";

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
client.interceptors.request.use((config) => {
    console.log("Base URL:", process.env.NEXT_PUBLIC_BASE_URL);
    console.log("Request Headers:", config.headers);
    const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


client.interceptors.response.use(
  (response) => {
    console.log("Response Data:", response.data);
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
        const refreshToken = typeof window !== "undefined" ? localStorage.getItem("refreshToken") : null;
        if (refreshToken) {
            return axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh`, { token: refreshToken })
                .then(res => {
                    if (res.status === 200) {
                        const newAccessToken = res.data.accessToken;
                        localStorage.setItem("accessToken", newAccessToken);
                        error.config.headers['Authorization'] = `Bearer ${newAccessToken}`;
                        return axios(error.config);
                    }
                });
        } else {
            if (typeof window !== "undefined") {
                window.location.href = "/auth/login";
            }
        }
    }
    return Promise.reject(error);
    }
);

export default client;