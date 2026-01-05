const request = require('supertest');
const express = require('express');
const contactRouter = require('../routes/contact');

// Create test app
const app = express();
app.use(express.json());
app.use('/api/contact', contactRouter);

describe('Contact API', () => {

    describe('POST /api/contact', () => {
        it('should submit a new inquiry', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    subject: 'Test Inquiry',
                    message: 'This is a test message for the contact form.'
                })
                .expect('Content-Type', /json/)
                .expect(201);

            expect(res.body.success).toBe(true);
            expect(res.body.inquiryId).toBeDefined();
        });

        it('should require name field', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    email: 'test@example.com',
                    message: 'Missing name field'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should require email field', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    name: 'Test User',
                    message: 'Missing email field'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should require message field', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    name: 'Test User',
                    email: 'test@example.com'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should validate email format', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    name: 'Test User',
                    email: 'invalidemail',
                    message: 'Test message'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should accept optional phone field', async () => {
            const res = await request(app)
                .post('/api/contact')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    phone: '+94771234567',
                    message: 'Test message with phone'
                })
                .expect(201);

            expect(res.body.success).toBe(true);
        });
    });
});
