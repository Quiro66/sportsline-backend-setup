import { Router } from 'express';
import { ClientController } from '../controllers/client.controller';

const router = Router();
const clientController = new ClientController();

// Define routes for client-related operations
router.post('/', clientController.createClient);
router.get('/', clientController.getAllClients);
router.get('/:id', clientController.getClientById);
router.put('/:id', clientController.updateClient);
router.delete('/:id', clientController.deleteClient);

export default router;