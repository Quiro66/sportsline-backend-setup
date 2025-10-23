# 🏗️ SportsLine Backend

Proyecto backend para SportsLine construido con **Node.js**, **TypeScript**, **Express** y **PostgreSQL**, usando **Sequelize** como ORM. Estructurado con buenas prácticas de arquitectura (DTO, DAO, modularización) y listo para despliegue con Docker.

## 📋 Características

- ✅ TypeScript + Express
- ✅ PostgreSQL + Sequelize ORM
- ✅ Autenticación JWT (preparado)
- ✅ Validación de datos con express-validator
- ✅ Arquitectura modular (Controllers, Services, DAOs, DTOs)
- ✅ Docker + Docker Compose
- ✅ Hot-reload con Nodemon
- ✅ ESLint + Prettier (configurado)

## 🚀 Requisitos Previos

Antes de inicializar el proyecto, asegúrate de tener instalado:

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0 (recomendado) o npm
- **PostgreSQL** >= 12 (local o Docker)
- **Docker** (opcional, para base de datos containerizada)

### Instalar pnpm (si no lo tienes)

```bash
npm install -g pnpm
```

## 📦 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd sportsline-backend-setup
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus credenciales:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus datos:

```env
NODE_ENV=development
PORT=3000

# Database Configuration
DB_NAME=sportsline
DB_USER=tu_usuario_postgres
DB_PASSWORD=tu_contraseña_postgres
DB_HOST=localhost
DB_PORT=5432
```

### 4. Configurar la base de datos

#### Opción A: Usar PostgreSQL local

1. Asegúrate de que PostgreSQL esté corriendo:
   ```bash
   sudo service postgresql status
   ```

2. Crea la base de datos:
   ```bash
   psql -U postgres
   CREATE DATABASE sportsline;
   \q
   ```

3. Descomenta la línea de conexión en `src/app.ts`:
   ```typescript
   // Línea 13-14
   connectToDatabase();
   ```

#### Opción B: Usar Docker Compose

```bash
sudo docker compose up -d db
```

Esto levantará un contenedor de PostgreSQL con las credenciales por defecto:
- Usuario: `user`
- Contraseña: `password`
- Base de datos: `sportsline`
- Puerto: `5432`

**Nota:** Si el puerto 5432 ya está en uso, edita `docker-compose.yml` y cambia el mapeo de puertos (ej: `5433:5432`).

## 🏃 Ejecutar el proyecto

### Modo desarrollo (con hot-reload)

```bash
pnpm run dev
```

El servidor estará disponible en: `http://localhost:3000`

### Modo producción

1. Compila el proyecto:
   ```bash
   pnpm run build
   ```

2. Ejecuta la versión compilada:
   ```bash
   pnpm start
   ```

## 🐳 Docker (Aplicación completa)

Para ejecutar tanto la aplicación como la base de datos en contenedores:

```bash
sudo docker compose up -d
```

Para detener los contenedores:

```bash
sudo docker compose down
```

## 📁 Estructura del Proyecto

```
src/
├── config/          # Configuración (database, etc.)
├── controllers/     # Controladores de rutas
├── dao/            # Data Access Objects
├── dto/            # Data Transfer Objects
├── middlewares/    # Middlewares personalizados
├── models/         # Modelos de Sequelize
├── routes/         # Definición de rutas
├── seeds/          # Datos iniciales
├── services/       # Lógica de negocio
└── app.ts          # Punto de entrada
```

## 🔌 Endpoints Disponibles

La API está disponible en `http://localhost:3000/api`

### Autenticación
- `POST /api/auth/register` - Registro de usuarios
- `POST /api/auth/login` - Inicio de sesión

### Usuarios
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario
- `POST /api/users` - Crear usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Clientes
- `GET /api/clients` - Listar clientes
- `GET /api/clients/:id` - Obtener cliente
- `POST /api/clients` - Crear cliente
- `PUT /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Eliminar cliente

### Productos
- `GET /api/products` - Listar productos
- `GET /api/products/:id` - Obtener producto
- `POST /api/products` - Crear producto
- `PUT /api/products/:id` - Actualizar producto
- `DELETE /api/products/:id` - Eliminar producto

## 🧪 Testing

```bash
pnpm run test
```

## 🛠️ Scripts Disponibles

```bash
pnpm run dev      # Ejecutar en modo desarrollo
pnpm run build    # Compilar TypeScript
pnpm start        # Ejecutar versión compilada
pnpm run lint     # Ejecutar ESLint
pnpm run format   # Formatear código con Prettier
```

## 📝 Notas Importantes

1. **Base de datos:** Asegúrate de que PostgreSQL esté corriendo antes de iniciar el servidor.

2. **Primer inicio:** La primera vez que ejecutes el proyecto, la base de datos se sincronizará automáticamente con los modelos de Sequelize.

3. **Hot-reload:** Los cambios en el código se recargarán automáticamente en modo desarrollo.

4. **TypeScript:** El proyecto usa TypeScript estricto. Los errores de tipo deben resolverse antes de compilar.

## 🤝 Contribuir

1. Crea un fork del proyecto
2. Crea una rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.