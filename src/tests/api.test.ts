import request from 'supertest';
import { app } from '../server';

describe('Rewards API', () => {
    describe('GET /users/:userId/balance', () => {
        it('should return initial balance of 0', async () => {
            const response = await request(app).get('/users/test-user/balance');
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('balance', 0);
        });
    });

    describe('POST /users/:userId/points/add', () => {
        it('should add points and update balance', async () => {
            // Add 100 points
            const addResponse = await request(app)
                .post('/users/test-user/points/add')
                .send({ amount: 100 });

            expect(addResponse.status).toBe(200);
            expect(addResponse.body).toHaveProperty('balance', 100);

            // Verify balance
            const getResponse = await request(app).get('/users/test-user/balance');
            expect(getResponse.status).toBe(200);
            expect(getResponse.body).toHaveProperty('balance', 100);
        });
    });

    describe('Webhook Logic', () => {
        it('should handle offer completion and update balance', async () => {
            // Webhook payload
            const payload = {
                userId: 'webhook-user',
                offerId: 'test-offer',
                points: 50
            };

            const webhookResponse = await request(app)
                .post('/api/webhooks/offer-completed')
                .send(payload);

            expect(webhookResponse.status).toBe(200);

            // Verify balance for webhook user
            const balaanceResponse = await request(app).get('/users/webhook-user/balance');
            expect(balaanceResponse.status).toBe(200);
            expect(balaanceResponse.body).toHaveProperty('balance', 50);
        });
    });
});
