import { AuthService } from '../../modules/auth/services/Auth.service';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock do PrismaClient
jest.mock('@prisma/client', () => {
  const mPrisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => mPrisma) };
});

describe('AuthService', () => {
  let authService: AuthService;
  let mockPrisma: any;

  beforeEach(() => {
    mockPrisma = new PrismaClient();
    authService = new AuthService(mockPrisma);
    jest.clearAllMocks();
  });

  it('should register a new user', async () => {
    const mockUser = {
      id: 'uuid-123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed-password',
      deletedAt: null,
    };

    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));
    mockPrisma.user.create.mockImplementation(() => Promise.resolve(mockUser));
    jest.spyOn(bcrypt, 'hash').mockImplementation(() => Promise.resolve('hashed-password'));
    jest.spyOn(jwt, 'sign').mockImplementation(() => 'mock-token');

    const response = await authService.register({
      email: 'john@example.com',
      password: 'password123',
      name: 'John Doe',
    });

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { email: 'john@example.com' },
    });
    expect(mockPrisma.user.create).toHaveBeenCalledWith({
      data: {
        email: 'john@example.com',
        name: 'John Doe',
        password: 'hashed-password',
      },
    });
    expect(response).toEqual({ token: 'mock-token' });
  });

  it('should throw error if email is already registered', async () => {
    mockPrisma.user.findUnique.mockImplementation(() =>
      Promise.resolve({ id: 'uuid-123', email: 'john@example.com', name: 'John Doe', password: 'hashed-password', deletedAt: null })
    );

    await expect(
      authService.register({
        email: 'john@example.com',
        password: 'password123',
        name: 'John Doe',
      })
    ).rejects.toThrow('Email já está em uso');
  });

  it('should login a user with valid credentials', async () => {
    const mockUser = {
      id: 'uuid-123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed-password',
      deletedAt: null,
    };

    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(mockUser));
    jest.spyOn(bcrypt, 'compare').mockImplementation(() => Promise.resolve(true));
    jest.spyOn(jwt, 'sign').mockImplementation(() => 'mock-token');

    const response = await authService.login({
      email: 'john@example.com',
      password: 'password123',
    });

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { email: 'john@example.com' },
    });
    expect(bcrypt.compare).toHaveBeenCalledWith('password123', 'hashed-password');
    expect(response).toEqual({ token: 'mock-token' });
  });

  it('should throw error for invalid credentials', async () => {
    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));

    await expect(
      authService.login({
        email: 'john@example.com',
        password: 'password123',
      })
    ).rejects.toThrow('Email ou senha inválidos');
  });
});