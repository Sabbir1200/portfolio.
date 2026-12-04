import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  email: z.string().trim().email("Enter a valid email address").max(120),
  message: z.string().trim().min(5, "Message is too short").max(2000),
  website: z.string().optional(), // honeypot field: real users leave it empty
});
