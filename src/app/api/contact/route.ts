import { NextRequest, NextResponse } from "next/server";
import { queue } from "@/lib/queue";
import { rateLimit } from "@/lib/rateLimit";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

  const rl = await rateLimit(`contact:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "You've sent several messages already. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const { name, email, message, website } = parsed.data;
  if (website) return NextResponse.json({ status: "queued" }, { status: 202 }); // bot: pretend success

  const cleanName = name.replace(/[\r\n]+/g, " ");
  const to = process.env.OWNER_EMAIL;
  if (!to) {
    return NextResponse.json({ error: "Contact delivery is not configured." }, { status: 500 });
  }

  await queue.add("email", {
    to,
    subject: `New portfolio message from ${cleanName}`,
    message: `From: ${cleanName} <${email}>\n\n${message}`,
    replyTo: email,
  });
  return NextResponse.json({ status: "queued" }, { status: 202 });
}
