import { User, Offer } from './types';

export class InMemoryStore {
    private users: Map<string, User>;
    private offers: Offer[];

    constructor() {
        this.users = new Map<string, User>();
        this.offers = [];
        // Seed data
        this.offers.push(
            { id: 'offer1', title: 'Welcome Bonus', points: 100, source: 'A' },
            { id: 'offer2', title: 'Referral Bonus', points: 50, source: 'B' }
        );
    }

    getUser(id: string): User {
        let user = this.users.get(id);
        if (!user) {
            user = { id, balance: 0 };
            this.users.set(id, user);
        }
        return user;
    }

    updateBalance(userId: string, amount: number): User {
        const user = this.getUser(userId);
        if (user.balance + amount < 0) {
            throw new Error('Insufficient funds');
        }
        user.balance += amount;
        return user;
    }

    addOffer(offer: Offer): void {
        this.offers.push(offer);
    }

    getOffers(): Offer[] {
        return this.offers;
    }
}

export const store = new InMemoryStore();
