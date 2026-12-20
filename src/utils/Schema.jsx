import {z} from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(1,"the name is required"),
    email: z.string().email("email not valid"),
    password: z
      .string()
      .min(6, "the password must be at least 6 characters long")
      .max(100),
    confirmPassword: z.string().min(1, "confirm the password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "the passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z
  .object({
    username: z.string().min(1, "Username is required"),
    password: z
      .string()
      .min(6, "the password must be at least 6 characters long")
      .max(100),
  });

export const contactSchema = z.object({
  name: z.string().min(2, "the name is required"),
  email: z.string().email("email not valid"),
  subject: z.string().min(2, "the subject is required"),
  message: z.string().min(10, "the message must be at least 10 characters long"),
});

export const checkoutSchema = z.object({
  fullName: z.string().min(2, "full name is required"),
  email: z.string().email("email not valid"),
  phone: z.string().min(8, "phone number is required"),
  address: z.string().min(5, "address is required"),
  city: z.string().min(2, "city is required"),
  payment: z.enum(["cod", "card"]),
});
