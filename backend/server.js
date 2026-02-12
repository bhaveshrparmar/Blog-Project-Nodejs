const express = require('express');
const app = express()
require("dotenv").config()
const cors = require("cors")
const port = process.env.PORT || 5000
require("./config/db")


app.use(express.json())
app.use(express.urlencoded())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.get("/", (req, res) => {
    res.send("Server is running")
})


const catRoute = require("./routes/blogcategory.route")
const postRoute = require("./routes/blogpost.route")
const userRoute = require("./routes/user.route")


app.use("/api/category", catRoute)
app.use("/api/post", postRoute)
app.use("/api/user", userRoute)


app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})