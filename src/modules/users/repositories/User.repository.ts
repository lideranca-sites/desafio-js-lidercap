import { PrismaClient, User } from '@prisma/client';

export class UserRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    async findAll(): Promise<Omit<User, 'password' | 'deletedAt'>[]> {
        const users = await this.prisma.user.findMany({
            where: { deletedAt: null },
        });
        const usersWithoutPassword = users.map(({ password, deletedAt, ...rest }) => rest);
        return usersWithoutPassword;
    }

    async findById(id: string): Promise<Omit<User, 'password' | 'deletedAt'> | null> {
        const user = await this.prisma.user.findUnique({
            where: { id, deletedAt: null },
        });
        if (!user) return null;

        const { password, deletedAt, ...rest } = user;
        return rest;
    }

    async findByEmail(email: string): Promise<Omit<User, 'password' | 'deletedAt'> | null> {
        const user = await this.prisma.user.findUnique({
            where: { email, deletedAt: null },
        });
        if (!user) return null;

        const { password, deletedAt, ...rest } = user;
        return rest;
    }

    async create(name: string, email: string, password: string): Promise<Omit<User, 'password' | 'deletedAt'>> {
        const user = await this.prisma.user.create({
            data: { name, email, password },
        });
        const { password: _, deletedAt, ...rest } = user;
        return rest;
    }

    async update(id: string, name?: string, email?: string, password?: string): Promise<Omit<User, 'password' | 'deletedAt'>> {
        const data: { name?: string; email?: string; password?: string } = {};
        if (name) data.name = name;
        if (email) data.email = email;
        if (password) data.password = password;

        const user = await this.prisma.user.update({
            where: { id, deletedAt: null },
            data,
        });

        const { password: _, deletedAt, ...rest } = user;
        return rest;
    }

    async delete(id: string): Promise<void> {
        await this.prisma.user.update({
            where: { id, deletedAt: null },
            data: { deletedAt: new Date() },
        });
    }
}