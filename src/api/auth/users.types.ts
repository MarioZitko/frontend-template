export interface User {
	id: string;
	email: string;
	name: string;
	role: string;
	createdAt: string;
	updatedAt: string;
}

export interface CreateUserInput {
	email: string;
	name: string;
	password: string;
	role: string;
}

export interface UpdateUserInput {
	email?: string;
	name?: string;
	role?: string;
}

export interface UsersListParams {
	page?: number;
	limit?: number;
	search?: string;
	role?: string;
}
