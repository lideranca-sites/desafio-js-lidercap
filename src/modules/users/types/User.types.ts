import { z } from 'zod';

export const userSchema = z.object({
    name: z.string().min(1, 'Name é obrigatório'),
    email: z.string().email('Formato de email inválido'),
    password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres')
});
export const updateSchema = z.object({
    name: z.string().min(1, 'Name é obrigatório').optional(),
    email: z.string().email('Formato de email inválido').optional(),
    password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres').optional()
});

export type UserInput = z.infer<typeof userSchema>;

