import request from 'supertest';
import app from '../../src/app'; // Adjust the path as necessary
import { User } from '../../src/models/user.model'; // Adjust the path as necessary

describe('User API', () => {
    beforeAll(async () => {
        // Setup code, e.g., connecting to the database
    });

    afterAll(async () => {
        // Cleanup code, e.g., closing the database connection
    });

    it('should create a new user', async () => {
        const newUser = {
            username: 'testuser',
            password: 'testpassword',
            role: 'admin',
        };

        const response = await request(app)
            .post('/api/users') // Adjust the endpoint as necessary
            .send(newUser);

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.username).toBe(newUser.username);
    });

    it('should fetch all users', async () => {
        const response = await request(app).get('/api/users'); // Adjust the endpoint as necessary

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should fetch a user by ID', async () => {
        const userId = 1; // Adjust based on your seed data

        const response = await request(app).get(`/api/users/${userId}`); // Adjust the endpoint as necessary

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', userId);
    });

    it('should update a user', async () => {
        const userId = 1; // Adjust based on your seed data
        const updatedUser = {
            username: 'updateduser',
        };

        const response = await request(app)
            .put(`/api/users/${userId}`) // Adjust the endpoint as necessary
            .send(updatedUser);

        expect(response.status).toBe(200);
        expect(response.body.username).toBe(updatedUser.username);
    });

    it('should delete a user', async () => {
        const userId = 1; // Adjust based on your seed data

        const response = await request(app).delete(`/api/users/${userId}`); // Adjust the endpoint as necessary

        expect(response.status).toBe(204);
    });
});