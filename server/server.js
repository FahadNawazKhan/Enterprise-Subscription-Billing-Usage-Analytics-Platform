import { app } from './app.js'
import { connectDb } from './config/db.js'
import dotenv from 'dotenv'
dotenv.config()

connectDb()

const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log('SERVER IS RUNNING AT PORT:', PORT)
})