import { User } from '../models/user.model';

export class UserDAO {
    async createUser(userData: Partial<User>): Promise<User> {
        const user = await User.create(userData);
        return user;
    }

    async getUserById(userId: number): Promise<User | null> {
        const user = await User.findByPk(userId);
        return user;
    }

    async updateUser(userId: number, userData: Partial<User>): Promise<User | null> {
        const user = await User.findByPk(userId);
        if (user) {
            await user.update(userData);
            return user;
        }
        return null;
    }

    async deleteUser(userId: number): Promise<boolean> {
        const user = await User.findByPk(userId);
        if (user) {
            await user.destroy();
            return true;
        }
        return false;
    }

    async getAllUsers(): Promise<User[]> {
        const users = await User.findAll();
        return users;
    }
}