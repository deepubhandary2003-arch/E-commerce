import { createProductService, listProducts } from "../services/product.service";

export const createProduct = async (req, res, next) => {
  try {
    const product = await createProductService(req.body, req.user.id);
    res.json(product);
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const products = await listProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
};
