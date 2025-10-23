import request from 'supertest';
import app from '../../src/app'; // Adjust the path as necessary
import { Client } from '../../src/models/client.model'; // Adjust the path as necessary

describe('Client API', () => {
    beforeAll(async () => {
        // Setup code to run before all tests, e.g., connecting to the database
    });

    afterAll(async () => {
        // Cleanup code to run after all tests, e.g., disconnecting from the database
    });

    it('should create a new client', async () => {
        const newClient = {
            name: 'Test Client',
            email: 'testclient@example.com',
            // Add other necessary fields
        };

        const response = await request(app)
            .post('/api/clients') // Adjust the endpoint as necessary
            .send(newClient);

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.name).toBe(newClient.name);
    });

    it('should retrieve a client by ID', async () => {
        const clientId = 1; // Use a valid client ID

        const response = await request(app)
            .get(`/api/clients/${clientId}`); // Adjust the endpoint as necessary

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', clientId);
    });

    it('should update a client', async () => {
        const clientId = 1; // Use a valid client ID
        const updatedClient = {
            name: 'Updated Client',
            email: 'updatedclient@example.com',
            // Add other necessary fields
        };

        const response = await request(app)
            .put(`/api/clients/${clientId}`) // Adjust the endpoint as necessary
            .send(updatedClient);

        expect(response.status).toBe(200);
        expect(response.body.name).toBe(updatedClient.name);
    });

    it('should delete a client', async () => {
        const clientId = 1; // Use a valid client ID

        const response = await request(app)
            .delete(`/api/clients/${clientId}`); // Adjust the endpoint as necessary

        expect(response.status).toBe(204);
    });
});