import { Router } from 'express';
import { AuthService } from './services/Auth.service';
import { validate } from '../../middleware/validate';
import { loginSchema, registerSchema } from './types/Auth';
import { AuthController } from './Controllers/Auth.controller';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();
const authService = new AuthService(prisma)
const authController = new AuthController(authService);

router.post('/login', validate(loginSchema), (req, res) => authController.login(req, res));
router.post('/register', validate(registerSchema), (req, res) => authController.register(req, res));

export default router;