import "dotenv/config";
import { Worker } from "bullmq";
import { createConnection } from "./lib/redis";
import { QUEUE_NAME, EmailJob } from "./lib/queue";
import { sendEmail } from "./lib/mailer";

const worker = new Worker(
  QUEUE_NAME,
  async (job) => sendEmail(job.data as EmailJob),
  { connection: createConnection(), concurrency: 5 }
);

worker.on("completed", (job) => console.log(`✔ email #${job.id} sent`));
worker.on("failed", (job, err) =>
  console.error(`✖ email #${job?.id} failed (attempt ${job?.attemptsMade}): ${err.message}`)
);

console.log("Email worker started, waiting for jobs...");
process.on("SIGTERM", async () => {
  await worker.close();
  process.exit(0);
});
