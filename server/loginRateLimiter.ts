export interface LoginRateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
}

interface LoginAttemptWindow {
  count: number;
  resetAt: number;
}

export function createLoginRateLimiter(maxAttempts = 5, windowMs = 15 * 60 * 1000) {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || !Number.isFinite(windowMs) || windowMs < 1) {
    throw new Error('Login rate-limit settings must be positive.');
  }

  const attempts = new Map<string, LoginAttemptWindow>();

  return {
    consume(key: string, now = Date.now()): LoginRateLimitResult {
      let window = attempts.get(key);
      if (window && now >= window.resetAt) {
        attempts.delete(key);
        window = undefined;
      }

      if (window && window.count >= maxAttempts) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil((window.resetAt - now) / 1000)),
        };
      }

      if (window) {
        window.count += 1;
      } else {
        attempts.set(key, { count: 1, resetAt: now + windowMs });
      }

      return { allowed: true };
    },
    reset(key: string): void {
      attempts.delete(key);
    },
  };
}
