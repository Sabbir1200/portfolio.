import { redis } from "./redis";

const MAX = Number(process.env.RATE_LIMIT_MAX ?? 5);
const WINDOW = Number(process.env.RATE_LIMIT_WINDOW_SECONDS ?? 60);

/** Fixed-window rate limiter backed by Redis (INCR + EXPIRE). */
export async function rateLimit(key: string) {
  const k = `rl:${key}`;
  const count = await redis.incr(k);
  if (count === 1) await redis.expire(k, WINDOW);
  const ttl = await redis.ttl(k);
  return { allowed: count <= MAX, remaining: Math.max(0, MAX - count), retryAfter: ttl };
}
