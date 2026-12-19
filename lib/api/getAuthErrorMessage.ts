import { isAxiosError } from "axios";

type Mode = "login" | "register";

// Turns an auth request error into a short message for the user
// instead of a raw "Request failed with status code 401".
export const getAuthErrorMessage = (error: unknown, mode: Mode): string => {
  if (!isAxiosError(error)) return "Something went wrong. Please try again.";

  if (!error.response) {
    return "Can't reach the server. Check your connection and try again.";
  }

  const { status } = error.response;

  if (mode === "login" && (status === 400 || status === 401)) {
    return "Wrong email or password.";
  }
  if (mode === "register" && status === 409) {
    return "An account with this email already exists. Try logging in.";
  }
  if (mode === "register" && status === 400) {
    return "Please check your email and password.";
  }
  if (status >= 500) {
    return "The server is having trouble right now. Please try again later.";
  }

  return "Something went wrong. Please try again.";
};
