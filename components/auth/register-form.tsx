"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError("Hasła nie są identyczne.");
      return;
    }
    if (password.length < 8) {
      setError("Hasło musi mieć co najmniej 8 znaków.");
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (!data.session) {
      // Projekt ma włączone potwierdzanie e-mail — użytkownik musi kliknąć link
      setNeedsConfirm(true);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  if (needsConfirm) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-8 text-center">
          <span className="font-display text-lg font-bold">
            media<span className="text-signal">.viral</span>
          </span>
          <p className="mt-4 text-sm text-foreground">
            Konto utworzone — sprawdź skrzynkę e-mail i potwierdź adres, aby
            się zalogować.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-8">
        <span className="font-display text-lg font-bold">
          media<span className="text-signal">.viral</span>
        </span>
        <p className="mb-6 mt-2 text-sm text-muted">
          Podaj adres e-mail i ustaw hasło, którego będziesz używać do
          logowania.
        </p>

        <form onSubmit={handleRegister} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs text-muted">Adres e-mail</label>
            <input
              type="email"
              required
              placeholder="ty@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">Hasło</label>
            <input
              type="password"
              required
              minLength={8}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">Powtórz hasło</label>
            <input
              type="password"
              required
              minLength={8}
              placeholder="••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>

          {error && <p className="text-xs text-signal">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-signal px-3 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Tworzenie konta..." : "Utwórz konto i przejdź do dashboardu"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-muted">
          Masz już konto?{" "}
          <Link href="/login" className="text-foreground hover:text-signal">
            Zaloguj się
          </Link>
        </p>
      </div>
    </main>
  );
}
