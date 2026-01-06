import { Router } from "express";
import {
  makePayment,
  getPaymentsByOrder,
} from "../controllers/payment.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { allowRoles } from "../middlewares/role.middleware";
import { ROLES } from "../constants/roles";

const router = Router();

// User makes payment
router.post(
  "/",
  authMiddleware,
  allowRoles(ROLES.USER),
  makePayment
);

// Admin views payment details
router.get(
  "/:orderId",
  authMiddleware,
  allowRoles(ROLES.ADMIN),
  getPaymentsByOrder
);

export default router;
