import { Router } from "express";
import { createProduct, getProducts } from "../controllers/product.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { ROLES } from "../constants/roles";


const router = Router();

router.post(
  "/",
  authMiddleware,
  allowRoles(ROLES.VENDOR),
  createProduct
);

router.get("/", getProducts);

export default router;
