import IORedis from "ioredis";

const url = process.env.REDIS_URL ?? "redis://localhost:6379";

/** BullMQ requires maxRetriesPerRequest: null */
export function createConnection() {
  return new IORedis(url, { maxRetriesPerRequest: null });
}

// Reuse one connection across hot reloads in dev
const g = globalThis as unknown as { __redis?: IORedis };
export const redis = g.__redis ?? createConnection();
if (process.env.NODE_ENV !== "production") g.__redis = redis;
