import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { AuthResponse, LoginInput } from '../types/Auth';
import jwt from 'jsonwebtoken';

export class AuthService {


    constructor(private prisma: PrismaClient) { }

    async login({ email, password }: LoginInput): Promise<AuthResponse> {
        const user = await this.prisma.user.findUnique({ where: { email, deletedAt: null  } });
        if (!user) {
            throw new Error('Email ou senha inválidos');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Email ou senha inválidos');
        }
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
            expiresIn: '1h',
        });

        return { token };
    }

    async register({ email, password, name }: LoginInput & { name: string }): Promise<AuthResponse> {
        const existingUser = await this.prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            throw new Error('Email já está em uso');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.create({
            data: { email, password: hashedPassword, name },
        });

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
            expiresIn: '1h',
        });

        return { token };
    }
}
