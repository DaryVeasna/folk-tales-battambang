"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { useApp } from "../../components/Providers";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false); // store a flag, so the message follows the language

  async function handleSubmit(e) {
    e.preventDefault();
    setError(false);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(true);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <main className="form-wrap">
      <h1 className="form-title">{t("login")}</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          placeholder={t("email")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="field-input"
        />
        <input
          type="password"
          placeholder={t("password")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="field-input"
        />
        {error && <p className="field-error">{t("errInvalidLogin")}</p>}
        <button type="submit" className="btn-primary">
          {t("login")}
        </button>
      </form>
      <p className="form-hint-line">
        {t("noAccount")}{" "}
        <Link href="/signup" className="text-link">
          {t("signup")}
        </Link>
      </p>
    </main>
  );
}