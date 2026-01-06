import jwt from "jsonwebtoken";
import { env } from "../config/envhelper";

export const signToken = (payload: object) =>
  jwt.sign(payload, env.JWT_SECRET, { expiresIn: "1d" });

export const verifyToken = (token: string) =>
  jwt.verify(token, env.JWT_SECRET);
