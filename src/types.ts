export interface User {
    id: string;
    balance: number;
}

export interface Offer {
    id: string;
    title: string;
    points: number;
    source: 'A' | 'B';
}
