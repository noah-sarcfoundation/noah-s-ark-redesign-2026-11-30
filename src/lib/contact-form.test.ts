import { test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema, submitContact } from "./contact-form";

const entry = { name: "Test Visitor", email: "visitor@example.com", topic: "Programs", message: "I would like to learn about your programs." };

test("contact submissions post the named form and all fields as URL-encoded data", async () => {
  let calls = 0;
  await submitContact({ ...entry, message: "Art & sports = opportunity" }, "", async (url, options) => {
    calls++;
    assert.equal(url, "/netlify-contact.html");
    assert.equal(options?.method, "POST");
    assert.equal(new Headers(options?.headers).get("Content-Type"), "application/x-www-form-urlencoded");
    const body = new URLSearchParams(String(options?.body));
    assert.equal(body.get("form-name"), "contact");
    assert.equal(body.get("email"), "visitor@example.com");
    assert.equal(body.get("name"), "Test Visitor");
    assert.equal(body.get("topic"), "Programs");
    assert.equal(body.get("message"), "Art & sports = opportunity");
    assert.equal(body.get("bot-field"), "");
    return new Response(null, { status: 200 });
  });
  assert.equal(calls, 1);
});

test("an unsuccessful submission is not treated as delivered", async () => {
  await assert.rejects(submitContact(entry, "", async () => new Response(null, { status: 404 })), /submission failed/);
});

test("invalid input never reaches the submission service", async () => {
  let calls = 0;
  await assert.rejects(submitContact({ ...entry, email: "not-an-email" }, "", async () => {
    calls++;
    return new Response(null);
  }));
  assert.equal(calls, 0);
  assert.equal(contactSchema.safeParse({ ...entry, topic: "Unknown" }).success, false);
});