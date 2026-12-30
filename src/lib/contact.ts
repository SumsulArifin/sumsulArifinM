import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().pipe(z.email("Enter a valid email address.").max(200)),
  subject: z.string().trim().min(3, "Enter a subject.").max(150).regex(/^[^\r\n]*$/, "Keep the subject on one line."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(5000),
});

// ponytail: in-memory, per server instance. Use a shared store if spam gets through.
const hits = new Map<string, number[]>();
export function rateLimited(key: string, now = Date.now(), max = 3, windowMs = 600_000) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const limited = recent.length >= max;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  return limited;
}
