import { Request, Response } from 'express';
import { UserService } from '../services/User.service';
import { userSchema } from '../types/User.types';

export class UserController {
    constructor(private userService: UserService) {}

    async getAllUsers(_: Request, res: Response): Promise<Response> {
        try {
            const users = await this.userService.getAllUsers();
            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
    }

    async getUserById(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const user = await this.userService.getUserById(id);

            if (!user) {
                return res.status(404).json({ error: 'Usuário não encontrado' });
            }

            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
    }

    async createUser(req: Request, res: Response): Promise<Response> {
        try {
            const { name, email, password } = userSchema.parse(req.body);
            const user = await this.userService.createUser(name, email, password);
            return res.status(201).json(user);
        } catch (error) {
            return res.status(400).json(error instanceof Error ? { error: error.message } : { error: 'Erro interno do servidor' });
        }
    }

    async updateUser(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const { name, email, password } = userSchema.partial().parse(req.body);
            const user = await this.userService.updateUser(id, name, email, password);
            return res.status(200).json(user);
        } catch (error) {
            return res.status(400).json(error instanceof Error ? { error: error.message } : { error: 'Erro interno do servidor' });
        }
    }

    async deleteUser(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            await this.userService.deleteUser(id);
            return res.status(204).send();
        } catch (error) {
            return res.status(400).json(error instanceof Error ? { error: error.message } : { error: 'Erro interno do servidor' });
        }
    }
}