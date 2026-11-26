import { z } from 'zod';

export const createUserScheme = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(8),
    role: z.enum(['ADMIN', 'USER']).optional().default('USER'),
})

export const userLogin = z.object({
    email: z.string().email(),
    password: z.string().min(8),
})

export type UserLoginDto = z.infer<typeof userLogin>;


export type CreateUserDto = z.infer<typeof createUserScheme>;

