import { Router } from "express";
import {
  placeOrder,
  getMyOrders,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/order.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { ROLES } from "../constants/roles";

const router = Router();

// User places order
router.post(
  "/",
  authMiddleware,
  allowRoles(ROLES.USER),
  placeOrder
);

// User views own orders
router.get(
  "/my",
  authMiddleware,
  allowRoles(ROLES.USER),
  getMyOrders
);

// Admin/Vendor updates order status
router.put(
  "/status",
  authMiddleware,
  allowRoles(ROLES.ADMIN, ROLES.VENDOR),
  updateOrderStatus
);

// User cancels order
router.delete(
  "/:orderId",
  authMiddleware,
  allowRoles(ROLES.USER),
  cancelOrder
);

export default router;
