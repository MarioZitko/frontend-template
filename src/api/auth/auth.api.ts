import baseApi from "@/api/base/baseApi";
import type { ApiResponse } from "@/api/base/api.types";
import type {
	AuthResponse,
	LoginCredentials,
	RegisterCredentials,
} from "@/api/auth/auth.types";

export const authApi = {
	login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
		const response = await baseApi.post<ApiResponse<AuthResponse>>(
			"/auth/login",
			credentials
		);
		return response.data.data;
	},

	register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
		const response = await baseApi.post<ApiResponse<AuthResponse>>(
			"/auth/register",
			credentials
		);
		return response.data.data;
	},

	logout: async (): Promise<void> => {
		await baseApi.post("/auth/logout");
	},

	getCurrentUser: async (): Promise<AuthResponse["user"]> => {
		const response = await baseApi.get<ApiResponse<AuthResponse["user"]>>(
			"/auth/me"
		);
		return response.data.data;
	},
};
