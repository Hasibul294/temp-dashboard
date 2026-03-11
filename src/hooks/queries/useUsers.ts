import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/services/axios';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
}

// Fetch all users
export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const response = await axiosInstance.get<User[]>('/users');
            return response.data;
        },
    });
};

// Fetch single user
export const useUser = (id: string) => {
    return useQuery({
        queryKey: ['users', id],
        queryFn: async () => {
            const response = await axiosInstance.get<User>(`/users/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

// Create user
export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (userData: Partial<User>) => {
            const response = await axiosInstance.post<User>('/users', userData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
};

// Update user
export const useUpdateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, ...userData }: Partial<User> & { id: string }) => {
            const response = await axiosInstance.put<User>(`/users/${id}`, userData);
            return response.data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['users', data.id] });
        },
    });
};

// Delete user
export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await axiosInstance.delete(`/users/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
};
