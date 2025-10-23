import { Product } from '../models/product.model';

export const productSeeds = [
    {
        name: 'Product 1',
        description: 'Description for Product 1',
        price: 100,
        stock: 50,
    },
    {
        name: 'Product 2',
        description: 'Description for Product 2',
        price: 150,
        stock: 30,
    },
    {
        name: 'Product 3',
        description: 'Description for Product 3',
        price: 200,
        stock: 20,
    },
];

export const seedProducts = async () => {
    for (const product of productSeeds) {
        await Product.create(product);
    }
};