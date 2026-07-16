// Validation helpers — pure predicates and result types.

import type { CreateTaskInput } from "../types";

export interface ValidationResult {
  ok: boolean;
  errors: Record<string, string>;
}

// WHY: we keep validation as a pure function rather than doing it inside the
// form component so the same rules can be exercised by tests and (later)
// by the API layer if we ever get a real backend.
export function validateTaskInput(input: CreateTaskInput): ValidationResult {
  const errors: Record<string, string> = {};
  const title = input.title?.trim() ?? "";
  if (title.length === 0) {
    errors.title = "Title is required.";
  } else if (title.length > 120) {
    errors.title = "Title must be 120 characters or fewer.";
  }
  const description = input.description?.trim() ?? "";
  if (description.length > 2000) {
    errors.description = "Description is too long (max 2000 characters).";
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}
