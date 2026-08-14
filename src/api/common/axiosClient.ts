import useAuthStore from "@/stores/useAuthStore";
import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let isRedirecting = false;

// 매 API 요청마다 Authrization Bearer 헤더에 Access Token 추가
axiosClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response) => {
    const newAccessToken = response.headers["authorization"];

    if (newAccessToken) {
      const token = newAccessToken.startsWith("Bearer ")
        ? newAccessToken.slice(7)
        : newAccessToken;
      useAuthStore.getState().setAuth(token);
      console.log("성공적으로 AccessToken 갱신");
    }

    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes("api/auth/refresh") &&
      !error.config?.url?.includes("/api/auth/sign-in")
    ) {
      if (!isRedirecting) {
        isRedirecting = true;
        useAuthStore.getState().clearAuth();
        alert("로그인이 만료되었습니다. 다시 로그인해주세요.");
        window.location.href = "/auth/sign-in";
      }
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
