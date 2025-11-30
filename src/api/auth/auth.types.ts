export interface LoginCredentials {
	email: string;
	password: string;
}

export interface RegisterCredentials {
	email: string;
	password: string;
	name: string;
}

export interface AuthTokens {
	accessToken: string;
	refreshToken: string;
}

export interface User {
	id: string;
	email: string;
	name: string;
	role: string;
	createdAt: string;
}

export interface AuthResponse {
	user: User;
	tokens: AuthTokens;
}
