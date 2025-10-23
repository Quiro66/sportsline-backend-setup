import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validationMiddleware } from '../middlewares/validation.middleware';
import { UserDTO } from '../dto/user.dto';

const router = Router();
const userController = new UserController();

// Route to create a new user
router.post('/', validationMiddleware(UserDTO), userController.createUser);

// Route to get all users
router.get('/', authMiddleware, userController.getAllUsers);

// Route to get a user by ID
router.get('/:id', authMiddleware, userController.getUserById);

// Route to update a user by ID
router.put('/:id', authMiddleware, validationMiddleware(UserDTO), userController.updateUser);

// Route to delete a user by ID
router.delete('/:id', authMiddleware, userController.deleteUser);

export default router;