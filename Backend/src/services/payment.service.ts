import { db } from "../db";
import { payments } from "../db/schema/payment.schema";
import { orders } from "../db/schema/order.schema";
import { eq } from "drizzle-orm";

/**
 * Make payment (mock)
 */
export const makePaymentService = async (
  orderId: string,
  amount: number,
  method: string
) => {
  // 1. Save payment
  await db.insert(payments).values({
    orderId,
    amount,
    paymentMethod: method,
    status: "SUCCESS",
  });

  // 2. Update order status
  await db
    .update(orders)
    .set({ status: "PAID" })
    .where(eq(orders.id, orderId));

  return { message: "Payment successful" };
};

/**
 * Get payments for an order (Admin)
 */
export const getPaymentsByOrderService = async (orderId: string) => {
  return db.select().from(payments).where(eq(payments.orderId, orderId));
};
