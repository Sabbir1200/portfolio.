import { Queue } from "bullmq";
import { redis } from "./redis";

export const QUEUE_NAME = "notifications";

export type EmailJob = { to: string; subject: string; message: string; replyTo?: string };

const g = globalThis as unknown as { __queue?: Queue };

export const queue =
  g.__queue ??
  new Queue(QUEUE_NAME, {
    connection: redis,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
      removeOnComplete: { age: 3600 },
      removeOnFail: { age: 86400 },
    },
  });
if (process.env.NODE_ENV !== "production") g.__queue = queue;
