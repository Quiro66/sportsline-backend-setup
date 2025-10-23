import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
    database: process.env.DB_NAME || 'sportsline',
    dialect: 'postgres',
    username: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    logging: false,
});

export const connectToDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection has been established successfully.');
        await sequelize.sync({ alter: false });
        console.log('✅ Database synchronized.');
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
        process.exit(1);
    }
};

export default sequelize;