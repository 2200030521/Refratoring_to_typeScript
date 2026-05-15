import request from 'supertest';
import app from '../server';
describe('Get Investor API', () => {
    test('valid API Call', async () => {
        const result = await request(app).get('/api/investors/INV001');
        expect(result.statusCode).toBe(200);
        expect(result.body.investor_id).not.toBeNull();
    });
});
