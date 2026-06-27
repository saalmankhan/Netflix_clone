import express from "express"
import { Login, Logout, Register } from "../controllers/userController.js"

const authRoutes = express.Router()

authRoutes.post("/register", Register)
authRoutes.post("/login", Login)
authRoutes.get("/logout", Logout)

export default authRoutes