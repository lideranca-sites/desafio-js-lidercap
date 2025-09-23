import { Request, Response } from 'express';
import { AuthService } from '../services/Auth.service';
import { LoginInput } from '../types/Auth';

export class AuthController {
    constructor(private authService: AuthService) { }

    async login(req: Request, res: Response): Promise<Response> {
        try {
            const { email, password } = req.body as LoginInput;

            const response = await this.authService.login({ email, password });

            return res.status(200).json(response);
        } catch (error) {
            return res.status(401).json({ error: (error as Error).message });
        }
    }

    async register(req: Request, res: Response): Promise<Response> {
        try {
            const { email, password, name } = req.body as LoginInput & { name: string };

            const response = await this.authService.register({ email, password, name });

            return res.status(201).json(response);
        } catch (error) {
            return res.status(400).json({ error: (error as Error).message });
        }
    }
}
