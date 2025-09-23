import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Formato de email inválido'),
  password: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres'),
});
export const registerSchema = z.object({
  email: z.string().email('Formato de email inválido'),
  password: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres'),
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export interface AuthResponse {
  token: string;
}