import request from 'supertest';
import app from '../../src/app'; // Adjust the path as necessary
import { User } from '../../src/models/user.model'; // Adjust the path as necessary
import { AuthService } from '../../src/services/auth.service'; // Adjust the path as necessary

describe('AuthController', () => {
    beforeAll(async () => {
        // Setup database connection and any necessary seed data
    });

    afterAll(async () => {
        // Cleanup database
    });

    describe('POST /auth/register', () => {
        it('should register a new user', async () => {
            const response = await request(app)
                .post('/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    role: 'admin'
                });
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('token');
        });

        it('should return 400 for duplicate username', async () => {
            await request(app)
                .post('/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    role: 'admin'
                });

            const response = await request(app)
                .post('/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    role: 'admin'
                });
            expect(response.status).toBe(400);
        });
    });

    describe('POST /auth/login', () => {
        it('should login an existing user', async () => {
            const response = await request(app)
                .post('/auth/login')
                .send({
                    username: 'testuser',
                    password: 'testpassword'
                });
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('token');
        });

        it('should return 401 for invalid credentials', async () => {
            const response = await request(app)
                .post('/auth/login')
                .send({
                    username: 'testuser',
                    password: 'wrongpassword'
                });
            expect(response.status).toBe(401);
        });
    });
});