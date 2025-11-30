import axios, {
	AxiosError,
	type AxiosInstance,
	type InternalAxiosRequestConfig,
} from "axios";
import type { ApiError } from "./api.types";

const API_BASE_URL =
	import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

const baseApi: AxiosInstance = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
	timeout: 30000,
});

baseApi.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		const token = localStorage.getItem("accessToken");
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

baseApi.interceptors.response.use(
	(response) => response,
	async (error: AxiosError<ApiError>) => {
		const originalRequest = error.config as InternalAxiosRequestConfig & {
			_retry?: boolean;
		};

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true;

			try {
				const refreshToken = localStorage.getItem("refreshToken");
				if (!refreshToken) throw new Error("No refresh token");

				const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
					refreshToken,
				});
				const newAccessToken = data.data.accessToken;

				localStorage.setItem("accessToken", newAccessToken);
				originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

				return baseApi(originalRequest);
			} catch {
				// Fixed: removed unused error variable
				localStorage.removeItem("accessToken");
				localStorage.removeItem("refreshToken");
				window.location.href = "/login";
				return Promise.reject(new Error("Session expired"));
			}
		}

		const normalizedError: ApiError = {
			message:
				error.response?.data?.message || error.message || "An error occurred",
			statusCode: error.response?.status || 0,
			errors: error.response?.data?.errors,
		};

		return Promise.reject(normalizedError);
	}
);

export default baseApi;
