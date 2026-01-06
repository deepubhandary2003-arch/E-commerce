import { db } from "../db";
import { categories } from "../db/schema/category.schema";
import { eq, isNull } from "drizzle-orm";

/**
 * Create category or sub-category
 */
export const createCategoryService = async (
  name: string,
  parentId?: string
) => {
  const [category] = await db
    .insert(categories)
    .values({ name, parentId: parentId || null })
    .returning();

  return category;
};

/**
 * Get all main categories
 */
export const getMainCategoriesService = async () => {
  return db.select().from(categories).where(isNull(categories.parentId));
};

/**
 * Get sub-categories by parent
 */
export const getSubCategoriesService = async (parentId: string) => {
  return db
    .select()
    .from(categories)
    .where(eq(categories.parentId, parentId));
};
