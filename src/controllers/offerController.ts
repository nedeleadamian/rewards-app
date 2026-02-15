import { Request, Response } from 'express';
import { store } from '../store';
import { Offer } from '../types';

// Mock Data
const sourceAOffers: Offer[] = [
    { id: 'offer-a-1', title: 'Source A Offer 1', points: 100, source: 'A' },
    { id: 'offer-a-2', title: 'Source A Offer 2', points: 50, source: 'A' }
];

const sourceBOffers: Offer[] = [
    { id: 'offer-b-1', title: 'Source B Offer 1', points: 200, source: 'B' },
    { id: 'offer-b-2', title: 'Source B Offer 2', points: 150, source: 'B' }
];

// Helper Function
const simulateDelay = <T>(data: T, ms: number): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), ms));
};

export const getOffers = async (req: Request, res: Response) => {
    try {
        const [offersA, offersB] = await Promise.all([
            simulateDelay(sourceAOffers, 5000),
            simulateDelay(sourceBOffers, 5000)
        ]);

        const allOffers = [...offersA, ...offersB];
        res.json(allOffers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch offers' });
    }
};

export const webhook = (req: Request, res: Response) => {
    const { userId, offerId, points } = req.body;

    if (!userId || !offerId || typeof points !== 'number' || points <= 0) {
        return res.status(400).json({ error: 'Invalid request data' });
    }

    try {
        store.updateBalance(userId, points);
        res.status(200).json({ success: true, message: 'User credited' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
