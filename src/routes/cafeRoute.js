import { Router } from "express";
import auth from "../middleware/auth.js"
import admin from "../middleware/admin.js";
import cafeControllers from "../controllers/cafeControllers.js";
const router = Router();

router.post("/create", auth.authUser, admin.checkAdmin, cafeControllers.CreateCafe);
router.get("/", cafeControllers.GetAllCafes);
router.get("/:id", cafeControllers.GetCafeById);
router.patch("/:id", auth.authUser, admin.checkAdmin, cafeControllers.UpdateCafe);
router.delete("/:id", auth.authUser, admin.checkAdmin, cafeControllers.DeleteCafe);

export default router;