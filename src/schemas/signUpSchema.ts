//use Zod for validation of string and values
import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(2, "user name must be two characters long")
  .max(20, "user name must be less than 20 characters long")
  .regex(/^[a-zA-Z0-9]+$/, "username not contain special char");

export const signUpSchema = z.object({
  userName: usernameValidation,
  email: z.string().email({
    message: "Invalid email address",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters long",
  }),
});
