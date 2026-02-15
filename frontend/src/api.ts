import axios from 'axios';
import type { User, Offer } from './types.ts';

const api = axios.create({
    baseURL: 'http://localhost:3000',
});

export const getUserBalance = async (userId: string): Promise<User> => {
    const response = await api.get(`/users/${userId}/balance`);
    return response.data;
};

export const addPoints = async (userId: string, amount: number): Promise<User> => {
    const response = await api.post(`/users/${userId}/points/add`, { amount });
    return response.data;
};

export const deductPoints = async (userId: string, amount: number): Promise<User> => {
    const response = await api.post(`/users/${userId}/points/deduct`, { amount });
    return response.data;
};

export const getOffers = async (): Promise<Offer[]> => {
    const response = await api.get('/api/offers');
    return response.data;
};
