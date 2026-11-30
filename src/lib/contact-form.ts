import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  topic: z.enum(["General question", "Programs", "Partnership", "Volunteering", "Press", "Other"]),
  message: z.string().trim().min(10, "Please write a few words about your message.").max(1500),
});

export async function submitContact(input: unknown, honeypot: string, request: typeof fetch = fetch) {
  const data = contactSchema.parse(input);
  const response = await request("/netlify-contact.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ "form-name": "contact", "bot-field": honeypot, ...data }).toString(),
  });
  if (!response.ok) throw new Error("Contact submission failed.");
}