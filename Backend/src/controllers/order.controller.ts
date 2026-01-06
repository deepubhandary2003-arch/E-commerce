import type { Request, Response, NextFunction } from "express";
import {
  createOrderService,
  getMyOrdersService,
  updateOrderStatusService,
  cancelOrderService,
} from "../services/order.service";


export const placeOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const order = await createOrderService(
      req.user.id,
      req.body.items
    );
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const getMyOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const orders = await getMyOrdersService(req.user.id);
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId, status } = req.body;
    const result = await updateOrderStatusService(orderId, status);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { orderId } = req.params;
    if (!orderId) return res.status(400).json({ message: "Order ID is required" });
    const result = await cancelOrderService(
      orderId,
      req.user.id
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};
