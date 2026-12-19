"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import { getAuthErrorMessage } from "@/lib/api/getAuthErrorMessage";
import css from "../AuthForm.module.css";

const SignUp = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    setError("");
    setIsPending(true);
    try {
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;

      const user = await register({ email, password });
      setUser(user);
      router.push("/profile");
    } catch (error) {
      setError(getAuthErrorMessage(error, "register"));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <main className={css.mainContent}>
      <div className={css.card}>
        <div className={css.icon} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </div>
        <h1 className={css.formTitle}>Create account</h1>
        <p className={css.subtitle}>Start capturing your thoughts in seconds.</p>

        <form className={css.form} action={handleSubmit}>
          <div className={css.formGroup}>
            <label htmlFor="email" className={css.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className={css.input}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="password" className={css.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className={css.input}
              placeholder="••••••••"
              autoComplete="new-password"
              required
            />
          </div>

          {error && <p className={css.error}>{error}</p>}

          <button
            type="submit"
            className={css.submitButton}
            disabled={isPending}
          >
            {isPending ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className={css.switch}>
          Already have an account?{" "}
          <Link href="/sign-in" prefetch={false}>
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default SignUp;
