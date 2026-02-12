const { default: mongoose } = require("mongoose");

exports.dbConfig = mongoose.connect("mongodb://localhost:27017/myBlog")

    .then(() => {
        console.log("connect MongoDB")
    })
    .catch((err) => {
        console.log(`error : ${err}`)
    })