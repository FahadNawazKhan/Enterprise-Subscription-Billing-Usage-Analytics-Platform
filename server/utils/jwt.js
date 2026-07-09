import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const generateToken = (userid) => {
    return jwt.sign(
        { id: userid }, process.env.JWT_SECRET, { expiresIn: '7d' }
    )
}

export const verifyToken = (userid) => {

}