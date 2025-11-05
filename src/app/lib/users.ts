// app/lib/users.ts (SERVER ONLY)

import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { User } from "../types/User";
const USERS_FILE = path.join(process.cwd(), "src/app/lib/users.json");

// Read users from JSON file
async function readUsers(): Promise<User[]> {
  try {
    const raw = await fs.readFile(USERS_FILE, "utf-8");
    return JSON.parse(raw || "[]");
  } catch (_) {
    await fs.writeFile(USERS_FILE, "[]", "utf-8");
    return [];
  }
}

//Write users to JSON file
async function writeUsers(users: User[]) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

export async function getUserByEmail(email: string) {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function getUserById(id: string) {
  const users = await readUsers();
  return users.find((u) => u.id === id);
}

export async function addUser(name: string, email: string, password: string) {
  const users = await readUsers();

  const salt = crypto.randomBytes(16).toString("hex");
  const passwordHash = hashPassword(password, salt);

  const newUser: User = {
    id: Date.now().toString(),
    name,
    email,
    passwordHash,
    salt,
  };

  users.push(newUser);
  await writeUsers(users);
  return newUser;
}

export function hashPassword(password: string, salt: string) {
  return crypto
    .pbkdf2Sync(password, salt, 100_000, 64, "sha512")
    .toString("hex");
}

export function verifyPassword(password: string, salt: string, hash: string) {
  const attempt = hashPassword(password, salt);
  return crypto.timingSafeEqual(Buffer.from(attempt, "hex"), Buffer.from(hash, "hex"));
}
