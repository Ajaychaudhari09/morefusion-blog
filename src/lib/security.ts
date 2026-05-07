/**
 * Basic HTML sanitization to prevent XSS.
 * Encodes special characters into HTML entities.
 */
export function sanitize(input: string): string {
  if (!input) return "";
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

/**
 * Validates an email address using a robust regex.
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email) && email.length <= 254;
}

/**
 * Validates a message or text input length.
 */
export function validateLength(text: string, min: number, max: number): boolean {
  const length = text.trim().length;
  return length >= min && length <= max;
}

// Simple in-memory store for rate limiting
const rateLimitStore = new Map<string, { count: number; lastReset: number }>();

/**
 * Simple rate limiting logic (in-memory).
 * Limits to 5 requests per minute per identifier.
 * In production clusters, replace with Redis.
 */
export async function checkRateLimit(identifier: string): Promise<boolean> {
  const now = Date.now();
  const limit = 5;
  const windowMs = 60 * 1000;

  const record = rateLimitStore.get(identifier);

  if (!record || (now - record.lastReset > windowMs)) {
    rateLimitStore.set(identifier, { count: 1, lastReset: now });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count += 1;
  return true;
}
