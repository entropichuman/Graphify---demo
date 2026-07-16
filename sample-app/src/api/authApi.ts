// Auth API — a tiny fake login endpoint so the AuthContext has something
// to call. Same in-memory pattern as tasksApi.

import type { User } from "../types";
import { ApiError, request } from "./client";
import { isValidEmail } from "../utils/validate";

const users: User[] = [
  { id: "user_ada", name: "Ada Lovelace", email: "ada@graphify.dev" },
  { id: "user_grace", name: "Grace Hopper", email: "grace@graphify.dev" },
  { id: "user_alan", name: "Alan Turing", email: "alan@graphify.dev" },
];

export async function login(email: string): Promise<User> {
  return request(
    "/auth/login",
    () => {
      if (!isValidEmail(email)) {
        throw new ApiError(400, "That doesn't look like an email address.");
      }
      const match = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase(),
      );
      if (!match) {
        throw new ApiError(
          401,
          `No user with email ${email}. Try ada@graphify.dev.`,
        );
      }
      return { ...match };
    },
    { latencyMs: 80 },
  );
}

export function listKnownUsers(): User[] {
  return users.map((u) => ({ ...u }));
}
