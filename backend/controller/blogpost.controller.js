const Post = require("../model/blogpost.model")

exports.addPost = async (req, res) => {
    try {
        const { category, post_title, publish_date, post_content, author } = req.body

        await Post.create({ category, post_title, publish_date, post_content, author })

            .then(() => {
                res.json({
                    success: true,
                    message: "Post Added Successfully"
                })
            })
            .catch((err) => {
                res.json({
                    success: false,
                    message: err.message || "Post Added Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Post Added Failed"
        })

    }
}


exports.ViewPost = async (req, res) => {
    try {

        await Post.find().populate("category")

            .then((records) => {
                res.json({
                    success: true,
                    records
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Post not found"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Post not found"
        })

    }
}


exports.DeletePost = async (req, res) => {
    try {

        const { id } = req.params
        await Post.findByIdAndDelete(id)

            .then(() => {
                res.json({
                    success: true,
                    message: "Post Deleted Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Post Deleted Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Post Deleted Failed"
        })

    }
}

exports.UpdatePost = async (req, res) => {
    try {

        const { id } = req.params
        const { category, post_title, publish_date, post_content, author } = req.body
        await Post.findByIdAndUpdate(id, { category, post_title, publish_date, post_content, author })

            .then(() => {
                res.json({
                    success: true,
                    message: "Post Updated Successfully"
                })
            })
            .catch((err) => {
                res.json({
                    success: false,
                    message: err.message || "Post Updated Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Post Updated Failed"
        })

    }
}