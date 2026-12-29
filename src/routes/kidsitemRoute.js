import { Router } from "express";
import auth from "../middleware/auth.js"
import admin from "../middleware/admin.js";
import KidsitemControllers from "../controllers/kidsItemControllers.js"
const router = Router();

router.post("/create", auth.authUser, admin.checkAdmin, KidsitemControllers.CreateKidsItem);
router.get("/", KidsitemControllers.GetAllKidsItem);
router.get("/:id", KidsitemControllers.GetKidsItemById);
router.patch("/:id", auth.authUser, admin.checkAdmin, KidsitemControllers.CreateKidsItem);
router.delete("/:id", auth.authUser, admin.checkAdmin, KidsitemControllers.CreateKidsItem);

export default router;