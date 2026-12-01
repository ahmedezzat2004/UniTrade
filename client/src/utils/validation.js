import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().regex(/^01\d{9}$/, "Use Egyptian format: 01xxxxxxxxx"),
  university: z.string().min(1, "Choose a university"),
  faculty: z.string().min(1, "Choose a faculty"),
  password: z.string().min(8, "Minimum 8 characters").regex(/[A-Za-z]/, "Include at least one letter").regex(/\d/, "Include at least one number"),
  confirmPassword: z.string()
}).refine((value) => value.password === value.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password")
});
