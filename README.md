# 🏗️ Configuración inicial del backend de SportsLine.
Proyecto base con Node.js, TypeScript y PostgreSQL, estructurado con Sequelize y Docker, siguiendo buenas prácticas de arquitectura (DTO, DAO, modularización) y estrategia Gitflow.

## 🔹 Incluye:

- Setup de TypeScript + Express

- Configuración de Sequelize + PostgreSQL

- Seeds iniciales (Usuario admin y productos de ejemplo)

- Estructura modular (models, controllers, routes, middlewares)

- Configuración Docker + Docker Compose

- Estrategia Gitflow con ramas main, develop y feature

# SportsLine Backend Project

## Overview
The SportsLine backend project is a Node.js application built with TypeScript and connected to a PostgreSQL database using Sequelize. This project serves as the foundation for managing users, clients, and products, with a focus on modularity and scalability.

## Features
- User authentication with JWT
- Role-based access control
- CRUD operations for clients and products
- Data validation and error handling
- Docker support for easy deployment

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- PostgreSQL (version 12 or higher)
- Docker (optional, for containerization)

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/sportsline-backend.git
   cd sportsline-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory and configure your database connection settings.

4. Run database migrations and seed data:
   ```bash
   npm run migrate
   npm run seed
   ```

5. Start the application:
   ```bash
   npm run start
   ```

### Docker
To run the application using Docker, execute the following command:
```bash
docker-compose up
```

## Usage
- The API is accessible at `http://localhost:3000`.
- Use tools like Postman or curl to interact with the API endpoints.

## Testing
Run unit tests using:
```bash
npm run test
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.