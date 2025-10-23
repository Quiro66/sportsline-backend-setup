import { Sequelize } from 'sequelize-typescript';
import { Client } from '../models/client.model';
import { Product } from '../models/product.model';
import { User } from '../models/user.model';

const sequelize = new Sequelize({
    database: process.env.DB_NAME,
    dialect: 'postgres',
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    models: [Client, Product, User], // Add your models here
});

export default sequelize;