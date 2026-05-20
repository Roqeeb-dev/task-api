import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { users } from "../lib/users";
import type { User } from "../lib/users";
import config from "../config";
import { AppError } from "../middlewares/error.middleware";

export async function register(email: string, name: string, password: string) {
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    throw new AppError("Email already in use", 400);
  }
  const SALT_ROUNDS = 10;
  const salt = await bcrypt.genSalt(SALT_ROUNDS);

  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser: User = {
    id: crypto.randomUUID(),
    email,
    name,
    password: hashedPassword,
  };

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email },
    config.jwtSecret,
    { expiresIn: "24h" },
  );

  users.push(newUser);

  return {
    token,
    user: { id: newUser.id, email: newUser.email, name: newUser.name },
  };
}

export async function login(email: string, password: string) {
  const user = users.find((u) => u.email === email);
  if (!user) {
    throw new AppError("User not found", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid password", 401);
  }

  const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
    expiresIn: "24h",
  });

  return {
    token,
    user: { id: user.id, email: user.email, name: user.name },
  };
}
