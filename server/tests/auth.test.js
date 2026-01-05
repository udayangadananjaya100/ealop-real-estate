const request = require('supertest');
const express = require('express');
const authRouter = require('../routes/auth');

// Create test app
const app = express();
app.use(express.json());
app.use('/api/auth', authRouter);

describe('Auth API', () => {

    describe('POST /api/auth/login', () => {
        it('should require email field', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    password: 'anypassword'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should require password field', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'test@example.com'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should return 401 for invalid credentials', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'nonexistent@email.com',
                    password: 'wrongpassword'
                })
                .expect(401);

            expect(res.body.error).toBeDefined();
        });
    });

    describe('POST /api/auth/register', () => {
        it('should require name field', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    email: 'new@example.com',
                    password: 'password123'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should require email field', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User',
                    password: 'password123'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should require password field', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User',
                    email: 'new@example.com'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });

        it('should reject short passwords', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User',
                    email: 'shortpass@example.com',
                    password: '123'
                })
                .expect(400);

            expect(res.body.error).toBeDefined();
        });
    });
});
