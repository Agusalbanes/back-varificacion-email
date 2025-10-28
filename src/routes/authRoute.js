// routes/authRoute.js
import express from "express"
import { register, login } from "../controllers/authController.js"
import { verifyEmail } from "../controllers/vericationController.js"

const router = express.Router()

router.post("/register", register) // ✅ Corregí "regirter" a "register"
router.post("/login", login)
router.get("/verify-email", verifyEmail) // NUEVA RUTA DE VERIFICACIÓN

export default router