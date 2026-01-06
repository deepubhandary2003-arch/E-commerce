import type { Request, Response, NextFunction } from "express";
import {
  makePaymentService,
  getPaymentsByOrderService,
} from "../services/payment.service";

export const makePayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId, amount, method } = req.body;
    const result = await makePaymentService(orderId, amount, method);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getPaymentsByOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    if (!orderId) return res.status(400).json({ message: "Order ID is required" });
    const payments = await getPaymentsByOrderService(orderId);
    res.json(payments);
  } catch (err) {
    next(err);
  }
};
