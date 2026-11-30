import type { RegisterData, RegisterReponse, LoginData, LoginResponse, User } from './auth.types';

const API_URL = import.meta.env.VITE_API_URL as string;

export async function register(
    data: RegisterData
): Promise<RegisterReponse> {
    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'accept': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || 'Failed to register user');
    }

    const userData = await response.json() as RegisterReponse;
    return userData;
}

export async function login(
    data: LoginData
): Promise<LoginResponse> {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'accept': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || 'Failed to log in user');
    }

    const loginData = await response.json() as LoginResponse;
    return loginData;
}