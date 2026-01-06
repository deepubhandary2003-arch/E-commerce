import { db } from "../db";
import  { products } from "../db/schema/product.schema";

export const createProductService = async (data: any, vendorId: string) => {
  const [product] = await db
    .insert(products)
    .values({ ...data, vendorId })
    .returning();

  return product;
};

export const listProducts = async () => {
  return db.select().from(products);
};
