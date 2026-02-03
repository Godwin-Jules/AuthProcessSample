export function formValidator(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  let response = {
    success: false,
    errors: {
      email: "",
      password: "",
    },
    data: {
      email: email,
      password: password,
    },
  };

  const isValidEmail = (email: string) =>
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]{2,}(?:\.[a-zA-Z0-9-]{2,})+$/.test(
      email,
    );

  if (!email || !password) {
    response.errors.email = "Email is required";
    response.errors.password = "Password is required";
  } else if (password.length < 8) {
    response.errors.password = "Password must be at least 8 characters";
  } else if (!isValidEmail(email)) {
    response.errors.email = "Invalid email address";
  } else {
    response.success = true;
  }

  return response;
}
