const { addPost, ViewPost, DeletePost, UpdatePost } = require("../controller/blogpost.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, addPost)
router.get("/", verifyUser, ViewPost)
router.delete("/:id", verifyUser, DeletePost)
router.put("/:id", verifyUser, UpdatePost)


module.exports = router