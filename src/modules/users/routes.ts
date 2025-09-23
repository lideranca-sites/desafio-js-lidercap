import { Router } from 'express';
import { UserController } from './controllers/User.controller';
import { UserService } from './services/User.service';
import { UserRepository } from './repositories/User.repository';
import { authMiddleware } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { updateSchema, userSchema } from './types/User.types';

const router = Router();
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get('/users', authMiddleware, (req, res) => userController.getAllUsers(req, res));
router.get('/users/:id', authMiddleware, (req, res) => userController.getUserById(req, res));
router.post('/users', authMiddleware, validate(userSchema), (req, res) => userController.createUser(req, res));
router.put('/users/:id', authMiddleware, validate(updateSchema), (req, res) => userController.updateUser(req, res));
router.delete('/users/:id', authMiddleware, (req, res) => userController.deleteUser(req, res));

export default router;