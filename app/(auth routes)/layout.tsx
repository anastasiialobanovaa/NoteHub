"use client";

import { useEffect, useState, startTransition } from "react";
import { useRouter } from "next/navigation";
import css from "./AuthForm.module.css";

type Props = {
  children: React.ReactNode;
};

export default function AuthRoutesLayout({ children }: Props) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    router.refresh();
    startTransition(() => {
      setLoading(false);
    });
  }, [router]);

  return <>{loading ? <div className={css.loading}>Loading...</div> : children}</>;
}
