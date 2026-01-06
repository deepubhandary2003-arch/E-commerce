import { Router } from "express";
import {
  createCategory,
  getCategories,
  getSubCategories,
} from "../controllers/category.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { ROLES } from "../constants/roles";

const router = Router();

// Admin creates category or sub-category
router.post(
  "/",
  authMiddleware,
  allowRoles(ROLES.ADMIN),
  createCategory
);

// Get main categories
router.get("/", getCategories);

// Get sub-categories of a category
router.get("/:parentId/sub", getSubCategories);

export default router;
