const mongoose = require("mongoose")

const CatSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category name is required!"],
        trim: true,
        unique: [true, "Category Already Exists!"]
    }
},
    { timestamps: true }
)

const Category = mongoose.model("Category", CatSchema)
module.exports = Category