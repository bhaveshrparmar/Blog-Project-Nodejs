const mongoose = require("mongoose")

const PostSchema = new mongoose.Schema({
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    post_title: {
        type: String,
        required: [true, "Post title is required!"],
        trim: true
    },
    publish_date: {
        type: String,
        required: [true, "Publish date is required!"]
    },
    post_content: {
        type: String
    },
    author: {
        type: String
    }
},
    { timestamps: true }
)

const Post = mongoose.model("Post", PostSchema)
module.exports = Post