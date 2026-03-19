import { z } from "zod";

export const contactUsValidationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email_address: z.string().min(1, 'Email address is required').email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

export const emailSubscriptionValidationSchema = z.object({
  email_address: z.string(),
});