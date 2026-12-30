import { test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema, rateLimited } from "./contact.ts";

const ok = { name: "Jane Doe", email: " jane@example.com ", subject: "Hello", message: "A long enough message." };

test("validation", () => {
  assert.equal(contactSchema.parse(ok).email, "jane@example.com");
  for (const bad of [{ name: " " }, { email: "x@" }, { subject: "a\nBcc: b" }, { message: "short" }])
    assert.equal(contactSchema.safeParse({ ...ok, ...bad }).success, false, JSON.stringify(bad));
});

test("rate limit", () => {
  assert.deepEqual([0, 1, 2, 3].map((t) => rateLimited("k", t)), [false, false, false, true]);
  assert.equal(rateLimited("k", 700_000), false);
});
