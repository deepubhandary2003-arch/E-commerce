import { db } from "../db";
import { orders } from "../db/schema/order.schema";
import { orderItems } from "../db/schema/order-item.schema";
import { eq } from "drizzle-orm";

export const createOrderService = async (
  userId: string,
  items: any[]
) => {
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [order] = await db
    .insert(orders)
    .values({ userId, totalAmount })
    .returning();

  if (!order) throw new Error("Failed to create order");

  const itemsData = items.map((item) => ({
    orderId: order.id,
    productId: item.productId,
    quantity: item.quantity,
    price: item.price,
  }));

  await db.insert(orderItems).values(itemsData);

  return order;
};

export const getMyOrdersService = async (userId: string) => {
  return db.select().from(orders).where(eq(orders.userId, userId));
};

export const updateOrderStatusService = async (
  orderId: string,
  status: string
) => {
  await db.update(orders).set({ status }).where(eq(orders.id, orderId));
  return { message: "Order status updated" };
};

export const cancelOrderService = async (
  orderId: string,
  userId: string
) => {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderId))
    .limit(1);

  if (!order) throw new Error("Order not found");
  if (order.userId !== userId) throw new Error("Not your order");
  if (order.status !== "PLACED")
    throw new Error("Order cannot be cancelled");

  await db
    .update(orders)
    .set({ status: "CANCELLED" })
    .where(eq(orders.id, orderId));

  return { message: "Order cancelled" };
};
