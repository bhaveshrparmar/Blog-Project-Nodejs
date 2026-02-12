const { signup, login, checkAuth } = require("../controller/user.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/signup", signup)
router.post("/login", login)
router.get("/checkAuth", verifyUser, checkAuth)


module.exports = router