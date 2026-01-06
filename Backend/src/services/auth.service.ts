import { db } from "../db";
import { users } from "../db/schema/user.schema";
import { hashPassword, comparePassword } from "../utils/password.util";
import { signToken } from "../utils/jwt.util";
import { eq } from "drizzle-orm";

export const registerUser = async ({ email, password, role }: { email: string; password: string; role: string }) => {
  const hashed = await hashPassword(password);
  await db.insert(users).values({ email, password: hashed, role });
  return { message: "User registered" };
};

export const loginUser = async ({ email, password }: { email: string; password: string }) => {
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  if (!user) throw new Error("User not found");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  return {
    token: signToken({ id: user.id, role: user.role }),
  };
};
