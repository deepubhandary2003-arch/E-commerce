import {
  addToCartService,
  getCartService,
  updateCartService,
  removeFromCartService,
} from "../services/cart.service";

export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const result = await addToCartService(
      req.user.id,
      productId,
      quantity
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getCart = async (req, res, next) => {
  try {
    const cartItems = await getCartService(req.user.id);
    res.json(cartItems);
  } catch (err) {
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const result = await updateCartService(
      req.params.cartId,
      req.body.quantity
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const result = await removeFromCartService(req.params.cartId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
