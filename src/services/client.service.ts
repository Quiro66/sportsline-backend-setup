import { ClientDAO } from '../dao/client.dao';
import { ClientDTO } from '../dto/client.dto';

export class ClientService {
    private clientDAO: ClientDAO;

    constructor() {
        this.clientDAO = new ClientDAO();
    }

    async createClient(clientData: ClientDTO) {
        return await this.clientDAO.create(clientData);
    }

    async getClientById(clientId: number) {
        return await this.clientDAO.findById(clientId);
    }

    async updateClient(clientId: number, clientData: ClientDTO) {
        return await this.clientDAO.update(clientId, clientData);
    }

    async deleteClient(clientId: number) {
        return await this.clientDAO.delete(clientId);
    }

    async getAllClients() {
        return await this.clientDAO.findAll();
    }
}