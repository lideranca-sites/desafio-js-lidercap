import { Request, Response, NextFunction } from 'express';
import { z, ZodObject } from 'zod';

export const validate = (schema: ZodObject) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        await schema.parseAsync(req.body);
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.format() });
        } else {
            res.status(500).json({ error: 'Erro interno do servidor' });
        }
    }
};