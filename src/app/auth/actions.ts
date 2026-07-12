"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// ============================================================
// Types
// ============================================================

export interface AuthResult {
  error: string | null;
}

// ============================================================
// Helpers
// ============================================================

/**
 * Extracts and validates email + password from FormData.
 * Returns a typed tuple or throws a redirect-safe error object.
 */
function extractCredentials(formData: FormData): {
  email: string;
  password: string;
} {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || typeof email !== "string" || !email.trim()) {
    throw new Error("Email is required.");
  }

  if (!password || typeof password !== "string" || !password.trim()) {
    throw new Error("Password is required.");
  }

  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    throw new Error("Please enter a valid email address.");
  }

  // Minimum password length
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  return {
    email: email.trim().toLowerCase(),
    password,
  };
}

/**
 * Maps Supabase auth error messages to user-friendly strings.
 */
function getReadableAuthError(message: string): string {
  const errorMap: Record<string, string> = {
    "Invalid login credentials":
      "Invalid email or password. Please try again.",
    "Email not confirmed":
      "Please verify your email address before signing in.",
    "User already registered":
      "An account with this email already exists. Try signing in instead.",
    "Signup requires a valid password":
      "Please enter a valid password (minimum 6 characters).",
    "Email rate limit exceeded":
      "Too many attempts. Please wait a few minutes and try again.",
    "For security purposes, you can only request this after":
      "Too many requests. Please wait a moment before trying again.",
  };

  // Check for partial matches (Supabase errors can vary)
  for (const [key, readable] of Object.entries(errorMap)) {
    if (message.toLowerCase().includes(key.toLowerCase())) {
      return readable;
    }
  }

  // Fallback for unknown errors
  return message || "An unexpected error occurred. Please try again.";
}

// ============================================================
// Server Actions
// ============================================================

/**
 * Authenticates a dispatcher user with email and password.
 *
 * - Reads `email` and `password` from FormData.
 * - Authenticates against Supabase Auth.
 * - Redirects to `/dashboard` on success.
 * - Returns `{ error }` on failure for client-side display.
 */
export async function login(
  _prevState: AuthResult,
  formData: FormData
): Promise<AuthResult> {
  let credentials: { email: string; password: string };

  try {
    credentials = extractCredentials(formData);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Invalid input.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    return {
      error: getReadableAuthError(error.message),
    };
  }

  // Revalidate layout data so the session is picked up immediately
  revalidatePath("/", "layout");

  // Redirect to dashboard — this throws internally (never returns)
  redirect("/dashboard");
}

/**
 * Creates a new dispatcher account with email and password.
 *
 * - Reads `email` and `password` from FormData.
 * - Registers the user via Supabase Auth with `dispatcher` role metadata.
 * - Supports email verification (Supabase sends confirmation email).
 * - Redirects to `/login` with a success message on completion.
 * - Returns `{ error }` on failure.
 */
export async function signup(formData: FormData): Promise<AuthResult> {
  let credentials: { email: string; password: string };

  try {
    credentials = extractCredentials(formData);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Invalid input.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      // Store dispatcher role in user metadata for RBAC
      data: {
        role: "dispatcher",
      },
      // Supabase will send a confirmation email to this address.
      // The user must verify before signing in (if "Confirm email"
      // is enabled in your Supabase Auth settings).
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/auth/confirm`,
    },
  });

  if (error) {
    return {
      error: getReadableAuthError(error.message),
    };
  }

  // Revalidate to clear any stale cached data
  revalidatePath("/", "layout");

  // Redirect to login page — user must verify email first
  redirect("/login?message=Check your email to confirm your account before signing in.");
}

/**
 * Signs out the current user and redirects to the login page.
 *
 * - Calls Supabase `signOut()` to invalidate the session.
 * - Clears cached layout data.
 * - Redirects to `/login`.
 */
export async function logout(): Promise<void> {
  const supabase = await createClient();

  await supabase.auth.signOut();

  // Revalidate so protected pages no longer see a session
  revalidatePath("/", "layout");

  redirect("/login");
}
