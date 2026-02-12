const { TrashCategory, addCategory, ViewCategory, UpdateCategory,  } = require("../controller/blogcategory.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, addCategory)
router.get("/", verifyUser, ViewCategory)
router.delete("/:id", verifyUser, TrashCategory)
router.put("/:id", verifyUser, UpdateCategory)


module.exports = router