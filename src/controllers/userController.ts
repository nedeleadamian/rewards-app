import { Request, Response } from 'express';
import { store } from '../store';

export const getBalance = (req: Request, res: Response) => {
    const { id } = req.params;
    const user = store.getUser(id as string);
    res.json({ id: user.id, balance: user.balance });
};

export const addPoints = (req: Request, res: Response) => {
    const { id } = req.params;
    const { amount, reason } = req.body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
        res.status(400).json({ error: 'Invalid amount' });
        return;
    }

    const user = store.updateBalance(id as string, amount);
    res.json(user);
};

export const deductPoints = (req: Request, res: Response) => {
    const { id } = req.params;
    const { amount, reason } = req.body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
        res.status(400).json({ error: 'Invalid amount' });
        return;
    }

    try {
        const user = store.updateBalance(id as string, -amount);
        res.json(user);
    } catch (error: any) {
        if (error.message === 'Insufficient funds') {
            res.status(400).json({ error: 'Insufficient funds' });
        } else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};
