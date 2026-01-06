import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.util";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = verifyToken(token);
    req.user = decoded as { id: string; role: string };
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

