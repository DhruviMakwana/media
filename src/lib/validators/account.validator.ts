import { z } from "zod";
import { USER_ROLE_TYPES } from "@/constants/users";

export const profileSchema = z.object({
  first_name: z
    .string()
    .min(1, "First name is required")
    .regex(/^[A-Za-z\s]+$/, "Please enter valid first name"),
  last_name: z
    .string()
    .min(1, "Last name is required")
    .regex(/^[A-Za-z\s]+$/, "Please enter valid last name"),
  email: z.string(),
});

export const accountPasswordValidationSchema = z
  .object({
    current_password: z
      .string()
      .optional()
      .refine((val) => val === undefined || val.length > 0, {
        message: "Current password is required",
      }),
    new_password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/\d/, "Password must include at least one number")
      .regex(
        /[!@#&*~_]/,
        "Password must include at least one special character (!@#&*~_)"
      ),
    confirm_password: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });

export const inviteUserValidationSchema = z.object({
  invited_emails: z
    .string()
    .min(1, "Please enter at least one email")
    .refine(
      (value) => {
        const emails = value.split(",").map((e) => e.trim());

        return (
          emails.length > 0 &&
          emails.every(
            (email) =>
              email !== "" && z.string().email().safeParse(email).success
          )
        );
      },
      {
        message: "Please enter valid email addresses, separated by commas",
      }
    ),
  role_to_join: z.enum([USER_ROLE_TYPES.ADMIN, USER_ROLE_TYPES.COLLABORATOR]),
});

export const editUserValidationSchema = z.object({
  name: z.string().min(1, "Please enter name").regex(/^[A-Za-z\s]+$/, "Please enter valid name"),
  role_to_join: z.enum([USER_ROLE_TYPES.ADMIN, USER_ROLE_TYPES.COLLABORATOR]),
});
