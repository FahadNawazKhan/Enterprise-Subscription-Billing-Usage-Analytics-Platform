import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(3, ('Atleast 3 characters are required')).max(50),
    email: z.string().email('invalid email'),
    password: z.string().min(6, 'Password must be atleast 6 characters')
})

export const loginSchema = z.object({
    email: z.string().email('invalid email'),
    password: z.string().min(6, 'Password must be atleast 6 characters')
})

