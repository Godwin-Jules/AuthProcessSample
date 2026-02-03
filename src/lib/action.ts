"use server";
import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { formValidator } from "./functions";
import { z } from "zod";

const testUser = {
  id: "1",
  email: "test@example.com",
  password: "test1234",
};

// const loginSchema = z.object({
//   email: z.email({ message: "Invalid email address" }).trim(),
//   password: z
//     .string()
//     .min(8, { message: "Password must be at least 8 characters" })
//     .trim(),
// });

export async function login(prevState: any, formData: FormData) {
  // const result = loginSchema.safeParse(Object.fromEntries(formData));
  const result = formValidator(formData);

  if (!result.success) {
    // return {
    //   errors: result.error?.flatten().fieldErrors,
    // };
    return {
      errors: result.errors,
    };
  }

  const { email, password } = result.data;

  if (email !== testUser.email || password !== testUser.password) {
    result.errors.email = "Invalid email or password";
    return {
      errors: result.errors,
    };
  }

  await createSession(testUser.id);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/");
}
