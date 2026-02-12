const bcrypt = require("bcryptjs");
const User = require("../model/user.model");
const jwt = require("jsonwebtoken")

exports.signup = async (req, res) => {
    const { username, email, password } = req.body
    const hash_pass = await bcrypt.hash(password, 10);

    await User.create({ username, email, password: hash_pass })
        .then(() => {
            res.json({
                success: true,
                message: "User Signup SuccessFully!"
            })
        })
        .catch((err) => {
            res.json({
                success: false,
                message: err.message
            })
        })
}


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body
        const userExist = await User.findOne({ email })

        if (!userExist) {
            return res.json({
                success: false,
                message: "email Id Not Exist!"
            })
        }

        const match = await bcrypt.compare(password, userExist.password)
        if (!match) {
            return res.json({
                success: false,
                message: "password not match!"
            })
        }

        const payload = {
            id: userExist._id,
            email: userExist.email,
            role_id: userExist.role_id
        }

        const token = jwt.sign(payload, "mykey", { expiresIn: "1h" })

        res.header("token", token)
            .json({
                success: true,
                message: "User Login Successfully!",
                token,
                user: {
                    id: userExist._id,
                    email: userExist.email,
                    username: userExist.username,
                    role_id: userExist.role_id
                }
            })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}

exports.checkAuth = async (req, res) => {
    try {
        let token = req.headers.authorization

        if (!token) {
            return res.json({
                success: false,
                message: "No token provided"
            })
        }

        token = token.split(" ")[1]
        const verifyToken = jwt.verify(token, "mykey")

        if (!verifyToken) {
            return res.json({
                success: false,
                message: "Invalid token"
            })
        }

        const user = await User.findById(verifyToken.id).select("-password")

        return res.json({
            success: true,
            user: user
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Token verification failed"
        })
    }
}