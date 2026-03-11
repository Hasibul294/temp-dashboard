import axiosInstance from './axios';

interface LoginCredentials {
    email: string;
    password: string;
}

interface AuthResponse {
    success: boolean;
    token: string;
    user: {
        id: string;
        email: string;
        name: string;
        role: string;
    };
}

export const authService = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        const response = await axiosInstance.post<AuthResponse>('/login', credentials);
        return response.data;
    },

    logout: async (): Promise<void> => {
        // Clear auth storage
        localStorage.removeItem('auth-storage');
        if (typeof window !== 'undefined') {
            window.location.href = '/login';
        }
    },

    getCurrentUser: async (userId: string) => {
        const response = await axiosInstance.get(`/users/${userId}`);
        return response.data;
    },
};

export default authService;
