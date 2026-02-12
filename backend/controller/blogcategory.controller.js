const Category = require("../model/blogcategory.model")

exports.addCategory = async (req, res) => {
    try {
        const { name } = req.body

        await Category.create({ name })

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Added Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Added Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Added Failed"
        })

    }
}


exports.ViewCategory = async (req, res) => {
    try {

        await Category.find()

            .then((records) => {
                res.json({
                    success: true,
                    records
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category not found"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category not found"
        })

    }
}


exports.TrashCategory = async (req, res) => {
    try {

        const { id } = req.params
        await Category.findByIdAndDelete(id)

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Deleted Successfully!"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Deleted Failed!"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Deleted Failed!"
        })

    }
}

exports.UpdateCategory = async (req, res) => {
    try {

        const { id } = req.params
        const { name } = req.body
        await Category.findByIdAndUpdate(id, { name })

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Updated Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Updated Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Updated Failed"
        })

    }
}