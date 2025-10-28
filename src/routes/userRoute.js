// routes/userRoute.js
import express from 'express'
import { createUser, deleteUser, getUsers, updateUser } from '../controllers/userController.js'
import { verifyTokenMiddleware } from '../middlewares/verifyTokenMiddleware.js'

export const userRoute = express.Router()

userRoute.post("/create", createUser)
userRoute.get("/getUsers", verifyTokenMiddleware, getUsers) // Protegida
userRoute.delete("/deleteUser/:id", verifyTokenMiddleware, deleteUser) // Protegida
userRoute.patch("/updateUser/:id", verifyTokenMiddleware, updateUser) // Protegida