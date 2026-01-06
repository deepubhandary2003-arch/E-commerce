import { db } from "../db";
import { cart } from "../db/schema/cart.schema";
import { eq, and } from "drizzle-orm";

/**
 * Add product to cart
 */
export const addToCartService = async (
  userId: string,
  productId: string,
  quantity: number
) => {
  // Check if product already in cart
  const existing = await db.query.cart.findFirst({
    where: and(
      eq(cart.userId, userId),
      eq(cart.productId, productId)
    ),
  });

  if (existing) {
    // Update quantity
    await db
      .update(cart)
      .set({ quantity: existing.quantity + quantity })
      .where(eq(cart.id, existing.id));

    return { message: "Cart updated" };
  }

  // Add new product
  await db.insert(cart).values({ userId, productId, quantity });

  return { message: "Product added to cart" };
};

/**
 * Get user's cart
 */
export const getCartService = async (userId: string) => {
  return db.select().from(cart).where(eq(cart.userId, userId));
};

/**
 * Update quantity
 */
export const updateCartService = async (
  cartId: string,
  quantity: number
) => {
  await db
    .update(cart)
    .set({ quantity })
    .where(eq(cart.id, cartId));

  return { message: "Quantity updated" };
};

/**
 * Remove item
 */
export const removeFromCartService = async (cartId: string) => {
  await db.delete(cart).where(eq(cart.id, cartId));
  return { message: "Item removed from cart" };
};

/**
 * Clear cart (after order)
 */
export const clearCartService = async (userId: string) => {
  await db.delete(cart).where(eq(cart.userId, userId));
};
