import express from 'express'
import dotenv from 'dotenv'
import { authRouter } from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'
dotenv.config()

export const app = express()

app.use(cookieParser())
app.use(express.json())

app.get('/api', (req, res) => {
    res.json('APP IS WORKING')
})

app.use('/api/auth', authRouter)