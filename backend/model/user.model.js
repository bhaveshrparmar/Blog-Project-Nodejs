const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({

    username: {
        type: String,
        required: [true, "User name is required!"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "User email is required!"],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "User password is required!"],
        trim: true
    },
    role_id : {
        type : String,
        default : "user",
        enum : ["user", "admin"]
    }
},
    { timestamps: true }
)

const User = mongoose.model("User", UserSchema)
module.exports = User