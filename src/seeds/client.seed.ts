import { Client } from '../models/client.model';

const seedClients = async () => {
    const clients = [
        {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '123-456-7890',
        },
        {
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            phone: '098-765-4321',
        },
        {
            name: 'Alice Johnson',
            email: 'alice.johnson@example.com',
            phone: '555-555-5555',
        },
    ];

    await Client.bulkCreate(clients);
};

seedClients()
    .then(() => {
        console.log('Client seed data has been added successfully.');
    })
    .catch((error) => {
        console.error('Error seeding client data:', error);
    });