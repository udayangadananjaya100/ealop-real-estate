const request = require('supertest');
const express = require('express');
const propertiesRouter = require('../routes/properties');

// Create test app
const app = express();
app.use(express.json());
app.use('/api/properties', propertiesRouter);

describe('Properties API', () => {

    describe('GET /api/properties', () => {
        it('should return a list of properties', async () => {
            const res = await request(app)
                .get('/api/properties')
                .expect('Content-Type', /json/)
                .expect(200);

            expect(res.body.success).toBe(true);
            expect(res.body.properties).toBeDefined();
            expect(Array.isArray(res.body.properties)).toBe(true);
            expect(res.body.count).toBeDefined();
        });

        it('should support pagination with page and pages in response', async () => {
            const res = await request(app)
                .get('/api/properties?page=1&limit=5')
                .expect(200);

            expect(res.body.properties.length).toBeLessThanOrEqual(5);
            expect(res.body.page).toBe(1);
            expect(res.body.pages).toBeDefined();
        });

        it('should filter by property type', async () => {
            const res = await request(app)
                .get('/api/properties?type=Hotel')
                .expect(200);

            if (res.body.properties.length > 0) {
                res.body.properties.forEach(property => {
                    expect(property.type).toBe('Hotel');
                });
            }
        });

        it('should filter by district', async () => {
            const res = await request(app)
                .get('/api/properties?district=Colombo')
                .expect(200);

            if (res.body.properties.length > 0) {
                res.body.properties.forEach(property => {
                    expect(property.district).toBe('Colombo');
                });
            }
        });

        it('should sort properties by price ascending', async () => {
            const res = await request(app)
                .get('/api/properties?sortBy=price&order=asc')
                .expect(200);

            const prices = res.body.properties.map(p => p.price);
            for (let i = 1; i < prices.length; i++) {
                expect(prices[i] >= prices[i - 1]).toBe(true);
            }
        });

        it('should search properties by keyword', async () => {
            const res = await request(app)
                .get('/api/properties?search=hotel')
                .expect(200);

            expect(res.body.success).toBe(true);
        });
    });

    describe('GET /api/properties/stats', () => {
        it('should return property statistics', async () => {
            const res = await request(app)
                .get('/api/properties/stats')
                .expect(200);

            expect(res.body.success).toBe(true);
            expect(res.body.stats).toBeDefined();
            expect(res.body.stats.total).toBeDefined();
            expect(res.body.stats.averageROI).toBeDefined();
        });
    });

    describe('GET /api/properties/:id', () => {
        it('should return a single property by ID', async () => {
            const res = await request(app)
                .get('/api/properties/1')
                .expect(200);

            expect(res.body.success).toBe(true);
            expect(res.body.property).toBeDefined();
            expect(res.body.property.id).toBe('1');
        });

        it('should return 404 for non-existent property', async () => {
            const res = await request(app)
                .get('/api/properties/nonexistent999')
                .expect(404);

            expect(res.body.error).toBeDefined();
        });
    });

    describe('POST /api/properties/:id/roi', () => {
        it('should calculate ROI for a property', async () => {
            const res = await request(app)
                .post('/api/properties/1/roi')
                .send({ monthlyRent: 1000000 })
                .expect(200);

            expect(res.body.success).toBe(true);
            expect(res.body.roi).toBeDefined();
        });

        it('should return 404 for non-existent property ROI calculation', async () => {
            const res = await request(app)
                .post('/api/properties/nonexistent999/roi')
                .send({ monthlyRent: 1000000 })
                .expect(404);

            expect(res.body.error).toBeDefined();
        });
    });
});
