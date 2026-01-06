import { registerUser, loginUser } from "../services/auth.service";

export const register = async (req, res) => {
  const data = await registerUser(req.body);
  res.json(data);
};

export const login = async (req, res) => {
  const data = await loginUser(req.body);
  res.json(data);
};
