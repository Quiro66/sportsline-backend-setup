export class AuthController {
    constructor(private authService: AuthService) {}

    async register(req: Request, res: Response) {
        try {
            const userData = req.body;
            const newUser = await this.authService.register(userData);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const token = await this.authService.login(email, password);
            res.status(200).json({ token });
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }

    async refreshToken(req: Request, res: Response) {
        try {
            const { token } = req.body;
            const newToken = await this.authService.refreshToken(token);
            res.status(200).json({ token: newToken });
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
}