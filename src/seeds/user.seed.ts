import { User } from '../models/user.model';

const seedUsers = async () => {
    const users = [
        {
            username: 'admin',
            password: 'admin123',
            role: 'admin',
        },
        {
            username: 'seller1',
            password: 'seller123',
            role: 'seller',
        },
        {
            username: 'seller2',
            password: 'seller456',
            role: 'seller',
        },
    ];

    for (const user of users) {
        await User.create(user);
    }
};

export default seedUsers;