
import { User } from "../models/User.js"
import { comparePassword, hashPassword } from "../utils/bcrypt.js"
import { generateToken } from "../utils/jwt.js"

export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'incorrect email or password'
            })
        }

        const checkPass = await comparePassword(password, user.password)

        if (!checkPass) {
            return res.status(400).json({
                success: false,
                message: 'Incorrect email or password'
            })
        }

        const token = generateToken(user._id)

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })


        res.status(200).json({
            success: true,
            message: 'Login successfull'
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const register = async (req, res) => {
    try {

        const { name, email, password } = req.body

        const existingMail = await User.findOne({ email })

        if (existingMail) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            })
        }

        const hashedpass = await hashPassword(password)

        const newData = {
            name,
            email,
            password: hashedpass
        }

        const user = await User.create(newData)

        const token = generateToken(user._id)

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export const logout = (req, res) => {

    res.clearCookie("token");

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });


}
export const me = (req, res) => {

    const { email, name } = req.user

    const data = { email, name }

    res.status(200).json({
        success: true,
        message: 'Authorized',
        data: data
    })
}