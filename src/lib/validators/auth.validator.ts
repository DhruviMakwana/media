import { z } from "zod";

export const signupSchema = z
  .object({
    first_name: z
      .string()
      .min(1, "First name is required")
      .regex(/^[A-Za-z\s]+$/, "Please enter valid first name"),
    last_name: z
      .string()
      .min(1, "Last name is required")
      .regex(/^[A-Za-z\s]+$/, "Please enter valid last name"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/\d/, "Password must include at least one number")
      .regex(
        /[!@#&*~_]/,
        "Password must include at least one special character (!@#&*~_)"
      ),
    confirm_password: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });

export const loginValidationSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordValidationSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Invalid email address"),
});

export const resetPasswordValidationSchema = z
  .object({
    new_password1: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/\d/, "Password must include at least one number")
      .regex(
        /[!@#&*~_]/,
        "Password must include at least one special character (!@#&*~_)"
      ),
    new_password2: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.new_password1 === data.new_password2, {
    path: ["new_password2"],
    message: "Passwords do not match",
  });

export const userInvitationFormSchema = z
  .object({
    first_name: z
      .string()
      .min(1, "First name is required")
      .regex(/^[A-Za-z\s]+$/, "Please enter valid first name"),
    last_name: z
      .string()
      .min(1, "Last name is required")
      .regex(/^[A-Za-z\s]+$/, "Please enter valid last name"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/\d/, "Password must include at least one number")
      .regex(
        /[!@#&*~_]/,
        "Password must include at least one special character (!@#&*~_)"
      ),
    confirm_password: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });
