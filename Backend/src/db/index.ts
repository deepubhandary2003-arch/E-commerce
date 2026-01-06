import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../config/envhelper";
import * as cartSchema from "./schema/cart.schema";
import * as orderSchema from "./schema/order.schema";
import * as orderItemSchema from "./schema/order-item.schema";
import * as productSchema from "./schema/product.schema";
import * as userSchema from "./schema/user.schema";

const schema = {
  ...cartSchema,
  ...orderSchema,
  ...orderItemSchema,
  ...productSchema,
  ...userSchema,
};

const pool = new Pool({
  connectionString: env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export const db = drizzle(pool, { schema });
