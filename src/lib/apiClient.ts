import axios from "axios";
import { getFieldErrors } from "./errorFormat";
import { clearCookies, getCookie, setCookie } from "./utils/cookies";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { ROUTES } from "@/constants/appRoutes";
import { API_ROUTES } from "@/constants/apiRoutes";

const BASE_API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const TOKEN_EXPIRED_CODE = "token_not_valid";

const apiClient = axios.create({
  baseURL: `${BASE_API_URL}`,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
  validateStatus: function (status) {
    return (status >= 200 && status < 300) || status === 302;
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getCookie(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers = {
      ...config.headers,
    };

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if(error?.status == 404){
      return Promise.reject({
        success: false,
        type: 'error',
        message: "Something went wrong"
      });
    }
    const originalRequest = error.config;
    const errorResponse = error.response?.data;
    const errorObj = getFieldErrors(errorResponse);

    const refreshToken = getCookie(STORAGE_KEYS.REFRESH_TOKEN);

    // Token expired or invalid
    if (errorResponse?.code === TOKEN_EXPIRED_CODE && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (!refreshToken) {
          throw new Error("Refresh token not found");
        }

        const res = await axios.post(
          `${BASE_API_URL}/${API_ROUTES.AUTH.REFRESH_TOKEN}`,
          {
            refresh: refreshToken,
          }
        );

        const newAccessToken = res.data.access;
        setCookie(STORAGE_KEYS.ACCESS_TOKEN, newAccessToken);

        // Retry original request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      } catch (err) {
        clearCookies();
        window.location.href = ROUTES.AUTH.LOGIN;
        return Promise.reject(err);
      }
    }
    return Promise.reject({
      success: false,
      ...errorResponse,
      ...errorObj,
    });
  }
);

export default apiClient;
