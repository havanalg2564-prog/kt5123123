import { Router } from "express"
import auth from "../middleware/auth.js"
import admin from "../middleware/admin.js"
import CategoryController from "../controllers/categoryController.js"

const router = Router()

router.post("/", auth.authUser, admin.checkAdmin, CategoryController.CreateCategory)
router.get("/", auth.authUser, admin.checkAdmin, CategoryController.GetAllCategories)
router.get("/:id", auth.authUser, admin.checkAdmin, CategoryController.GetCategoryById)
router.delete("/:id", auth.authUser, admin.checkAdmin, CategoryController.DeleteCategory)
router.patch("/:id", auth.authUser, admin.checkAdmin, CategoryController.UpdateCategory)

export default router