import { User } from '@prisma/client';
import { UserRepository } from '../repositories/User.repository';
import bcrypt from 'bcryptjs';

export class UserService {
    constructor(private userRepository: UserRepository) {}

    async getAllUsers(): Promise<Omit<User, 'password' | 'deletedAt'>[]> {
        return this.userRepository.findAll();
    }

    async getUserById(id: string): Promise<Omit<User, 'password' | 'deletedAt'> | null> {
        return this.userRepository.findById(id);
    }

    async createUser(name: string, email: string, password: string): Promise<Omit<User, 'password' | 'deletedAt'>> {
        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('Email já está em uso');
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        return this.userRepository.create(name, email, hashedPassword);
    }


    async updateUser(id: string, name?: string, email?: string, password?: string): Promise<Omit<User, 'password' | 'deletedAt'>> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new Error('Usuário não encontrado');
        }

        if (email && email !== user.email) {
            const existingUser = await this.userRepository.findByEmail(email);
            if (existingUser) {
                throw new Error('Email já está em uso');
            }
        }

        return this.userRepository.update(id, name, email, password);
    }

    async deleteUser(id: string): Promise<void> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new Error('Usuário não encontrado');
        }
        await this.userRepository.delete(id);
    }
}
