export type RegisterData = {
    email: string,
    password: string,
    passwordConfirmation: string
}

export type RegisterReponse = {
    message: string;
    user: User;
}

export type LoginData = {
    email: string;
    password: string;
}

export type LoginResponse = {
    message: string;
    token: string;
}

export type User = {
    id: number;
    email: string;
}
