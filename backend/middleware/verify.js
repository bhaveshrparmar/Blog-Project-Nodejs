const jwt = require("jsonwebtoken")

exports.verifyUser = async (req, res, next) => {
    try {
        let token = req.headers.authorization
        if (!token) {
            return res.json({
                success: false,
                message: "you are not authenticate!"
            })
        }

        token = token.split(" ")[1]
        const verifyToken = jwt.verify(token, "mykey")
        if (!verifyToken) {
            return res.json({
                success: false,
                message: "you are not authenticate!"
            })
        }

        req.user = verifyToken
        next()

    } catch (error) {
        res.json({
            success: false,
            message: "you are not authenticate!"
        })
    }
}

exports.verifyRoles = (roles) => {
    return (req, res, next) => {
        const { role_id } = req.user
        if (roles.includes(role_id)) {
            next()
        } else {
            return res.json({
                success: false,
                message: "you are not authorization!"
            })
        }
    }
}