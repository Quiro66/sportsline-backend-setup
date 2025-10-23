import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    async register(req: Request, res: Response) {
        try {
            const userData = req.body;
            const newUser = await this.authService.register(userData);
            res.status(201).json(newUser);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Registration failed';
            res.status(400).json({ message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const token = await this.authService.login(email, password);
            res.status(200).json({ token });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Login failed';
            res.status(401).json({ message });
        }
    }

    async refreshToken(req: Request, res: Response) {
        try {
            const { token } = req.body;
            const newToken = await this.authService.refreshToken(token);
            res.status(200).json({ token: newToken });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Token refresh failed';
            res.status(401).json({ message });
        }
    }
}