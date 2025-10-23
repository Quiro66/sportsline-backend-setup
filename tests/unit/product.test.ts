import request from 'supertest';
import app from '../../src/app'; // Adjust the path as necessary
import { Product } from '../../src/models/product.model'; // Adjust the path as necessary

describe('Product API', () => {
    beforeAll(async () => {
        // Setup database connection and any necessary seed data
    });

    afterAll(async () => {
        // Clean up database connections
    });

    it('should create a new product', async () => {
        const newProduct = {
            name: 'Test Product',
            price: 100,
            description: 'This is a test product',
        };

        const response = await request(app)
            .post('/api/products') // Adjust the endpoint as necessary
            .send(newProduct);

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.name).toBe(newProduct.name);
    });

    it('should get all products', async () => {
        const response = await request(app).get('/api/products'); // Adjust the endpoint as necessary

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should update a product', async () => {
        const product = await Product.create({
            name: 'Product to Update',
            price: 50,
            description: 'This product will be updated',
        });

        const updatedProduct = {
            name: 'Updated Product',
            price: 150,
            description: 'This product has been updated',
        };

        const response = await request(app)
            .put(`/api/products/${product.id}`) // Adjust the endpoint as necessary
            .send(updatedProduct);

        expect(response.status).toBe(200);
        expect(response.body.name).toBe(updatedProduct.name);
    });

    it('should delete a product', async () => {
        const product = await Product.create({
            name: 'Product to Delete',
            price: 30,
            description: 'This product will be deleted',
        });

        const response = await request(app)
            .delete(`/api/products/${product.id}`); // Adjust the endpoint as necessary

        expect(response.status).toBe(204);
    });
});