import { Router } from "express";
import {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
} from "../controllers/cart.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { ROLES } from "../constants/roles";

const router = Router();

// Add to cart
router.post(
  "/",
  authMiddleware,
  allowRoles(ROLES.USER),
  addToCart
);

// View cart
router.get(
  "/",
  authMiddleware,
  allowRoles(ROLES.USER),
  getCart
);

// Update quantity
router.put(
  "/:cartId",
  authMiddleware,
  allowRoles(ROLES.USER),
  updateCartItem
);

// Remove item
router.delete(
  "/:cartId",
  authMiddleware,
  allowRoles(ROLES.USER),
  removeCartItem
);

export default router;
