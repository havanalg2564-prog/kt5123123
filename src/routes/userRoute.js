import { Router } from "express";
import authController from "../controllers/authController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";


const router = Router()

router.post("/registration", authController.register)
router.post("/login", authController.login)
router.get('/me' , auth.authUser , authController.getMe )
router.delete("/:id", auth.authUser, admin.checkAdmin, authController.delete )

export default router