import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import connectDb from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import cors from "cors"

dotenv.config()

const app = express()
const port = process.env.PORT

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

// middleware
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended:true }))

// API
app.use("/api/v1/auth", authRoutes)

app.get("/", (req, res)=> {
    res.send("Hello From Server")
})

app.listen(port, ()=>{
    console.log(`Server started at ${port}`)
    connectDb()
})

