import type { Request, Response, NextFunction } from "express";
import {
  createCategoryService,
  getMainCategoriesService,
  getSubCategoriesService,
} from "../services/category.service";

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, parentId } = req.body;
    const category = await createCategoryService(name, parentId);
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await getMainCategoriesService();
    res.json(categories);
  } catch (err) {
    next(err);
  }
};

export const getSubCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { parentId } = req.params;
    if (!parentId) return res.status(400).json({ message: "Parent ID is required" });
    const subCategories = await getSubCategoriesService(parentId);
    res.json(subCategories);
  } catch (err) {
    next(err);
  }
};
