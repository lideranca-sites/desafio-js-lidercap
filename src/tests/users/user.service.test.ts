import { UserService } from '../../modules/users/services/User.service';
import { UserRepository } from '../../modules/users/repositories/User.repository';
import { PrismaClient } from '@prisma/client';

// Mock do PrismaClient
jest.mock('@prisma/client', () => {
  const mPrisma = {
    user: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => mPrisma) };
});

describe('UserService', () => {
  let userService: UserService;
  let userRepository: UserRepository;
  let mockPrisma: any;

  beforeEach(() => {
    mockPrisma = new PrismaClient();
    userRepository = new UserRepository();
    userService = new UserService(userRepository);
    jest.clearAllMocks();
  });

  it('should create a user', async () => {
    const mockUser = {
      id: 'uuid-123',
      name: 'John Doe',
      email: 'john@example.com',
    };

    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));
    mockPrisma.user.create.mockImplementation(() => Promise.resolve({ ...mockUser, password: 'hashed-password', deletedAt: null }));

    const user = await userService.createUser('John Doe', 'john@example.com', 'hashed-password');

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({ where: { email: 'john@example.com', deletedAt: null } });
    expect(mockPrisma.user.create).toHaveBeenCalledWith({
      data: {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashed-password',
      },
    });
    expect(user).toEqual(mockUser);
  });

  it('should throw error if email is already in use', async () => {
    mockPrisma.user.findUnique.mockImplementation(() =>
      Promise.resolve({ id: 'uuid-123', name: 'John Doe', email: 'john@example.com', deletedAt: null })
    );

    await expect(userService.createUser('John Doe', 'john@example.com', 'hashed-password')).rejects.toThrow(
      'Email já está em uso'
    );
  });

  it('should retrieve all users', async () => {
    const mockUsers = [
      { id: 'uuid-123', name: 'John Doe', email: 'john@example.com' },
      { id: 'uuid-456', name: 'Jane Doe', email: 'jane@example.com' },
    ];

    mockPrisma.user.findMany.mockImplementation(() => Promise.resolve(mockUsers));

    const users = await userService.getAllUsers();

    expect(mockPrisma.user.findMany).toHaveBeenCalledWith({ where: { deletedAt: null } });
    expect(users).toEqual(mockUsers);
  });

  it('should retrieve a user by ID', async () => {
    const mockUser = {
      id: 'uuid-123',
      name: 'John Doe',
      email: 'john@example.com',
    };

    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(mockUser));

    const user = await userService.getUserById('uuid-123');

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({ where: { id: 'uuid-123', deletedAt: null } });
    expect(user).toEqual(mockUser);
  });

  it('should return null if user is not found', async () => {
    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));

    const user = await userService.getUserById('uuid-123');

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({ where: { id: 'uuid-123', deletedAt: null } });
    expect(user).toBeNull();
  });

  it('should update a user', async () => {
    const mockUser = {
      id: 'uuid-123',
      name: 'John Doe',
      email: 'john@example.com',
    };

    mockPrisma.user.findUnique
      .mockImplementationOnce(() => Promise.resolve(mockUser))
      .mockImplementationOnce(() => Promise.resolve(null));
    mockPrisma.user.update.mockImplementation(() => Promise.resolve({ ...mockUser, name: 'Updated John', deletedAt: null }));

    const user = await userService.updateUser('uuid-123', 'Updated John', undefined, undefined);

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({ where: { id: 'uuid-123', deletedAt: null } });
    expect(mockPrisma.user.update).toHaveBeenCalledWith({
      where: { id: 'uuid-123', deletedAt: null },
      data: { name: 'Updated John' },
    });
    expect(user).toEqual({ ...mockUser, name: 'Updated John' });
  });

  it('should throw error if user not found on update', async () => {
    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));

    await expect(userService.updateUser('uuid-123', 'Updated John')).rejects.toThrow('Usuário não encontrado');
  });

  it('should throw error if email is already in use on update', async () => {
    mockPrisma.user.findUnique
      .mockImplementationOnce(() => Promise.resolve({ id: 'uuid-123', name: 'John Doe', email: 'john@example.com', deletedAt: null }))
      .mockImplementationOnce(() => Promise.resolve({ id: 'uuid-456', name: 'Jane Doe', email: 'jane@example.com', deletedAt: null }));

    await expect(userService.updateUser('uuid-123', undefined, 'jane@example.com')).rejects.toThrow(
      'Email já está em uso'
    );
  });

  it('should soft delete a user', async () => {
    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve({ id: 'uuid-123', name: 'John Doe', email: 'john@example.com', deletedAt: null }));
    mockPrisma.user.update.mockImplementation(() => Promise.resolve({ id: 'uuid-123', name: 'John Doe', email: 'john@example.com', deletedAt: new Date() }));

    await userService.deleteUser('uuid-123');

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({ where: { id: 'uuid-123', deletedAt: null } });
    expect(mockPrisma.user.update).toHaveBeenCalledWith({
      where: { id: 'uuid-123', deletedAt: null },
      data: { deletedAt: expect.any(Date) },
    });
  });

  it('should throw error if user not found on soft delete', async () => {
    mockPrisma.user.findUnique.mockImplementation(() => Promise.resolve(null));

    await expect(userService.deleteUser('uuid-123')).rejects.toThrow('Usuário não encontrado');
  });
});