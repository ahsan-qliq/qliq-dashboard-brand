import { z } from "zod";

export const forgetPasswordSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    verifyEmail: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    verifyPassword: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.email === data.verifyEmail, {
    path: ["verifyEmail"],
    message: "Emails do not match",
  })
  .refine((data) => data.password === data.verifyPassword, {
    path: ["verifyPassword"],
    message: "Passwords do not match",
  });

export type  ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;


export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;


export const kycSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  passportImage: z.any().nullable(),
  emiratesId: z.string().min(1, "Emirates ID is required"),
  emirateImage: z.any().nullable(),
  companyName: z.string().min(1, "Company name is required"),
  companywebsite: z.string().url("Enter a valid URL"),
  tradelicense: z.string().min(1, "Trade license is required"),
  tradeImage: z.any().nullable(),
  vatcertificate: z.string().min(1, "VAT certificate is required"),
  vatImage: z.any().nullable(),
});

export type KycFormValues = z.infer<typeof kycSchema>;

export const claimProfileSchema = z.object({
  selectedBrand: z.number().min(0, "Please select a brand"),
});

export type claimProfileValues = z.infer<typeof claimProfileSchema>;
