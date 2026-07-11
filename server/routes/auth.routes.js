import express from 'express'
import { login, logout, me, register } from '../controllers/auth.controller.js'
import { validate } from '../middlewares/validate.middleware.js'
import { loginSchema, registerSchema } from '../validators/auth.validator.js'
import { protect } from '../middlewares/auth.middleware.js'

export const authRouter = express.Router()

authRouter.post('/login', validate(loginSchema), login)
authRouter.post('/register', validate(registerSchema), register)
authRouter.post('/logout', logout)
authRouter.get('/me', protect , me)