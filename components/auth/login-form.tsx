"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError("Nieprawidłowy e-mail lub hasło.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-8">
        <span className="font-display text-lg font-bold">
          media<span className="text-signal">.viral</span>
        </span>
        <p className="mb-6 mt-2 text-sm text-muted">
          Podaj e-mail i hasło, których użyłeś przy rejestracji.
        </p>

        <form onSubmit={handleLogin} className="space-y-3">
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
            <div className="mb-1 flex items-center justify-between">
              <label className="block text-xs text-muted">Hasło</label>
              <button
                type="button"
                className="text-xs text-muted hover:text-signal"
                onClick={() =>
                  alert("Wyślemy link do resetu hasła na podany adres e-mail.")
                }
              >
                Nie pamiętasz hasła?
              </button>
            </div>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>

          {error && <p className="text-xs text-signal">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-signal px-3 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Logowanie..." : "Zaloguj się"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-muted">
          Nie masz konta?{" "}
          <Link href="/register" className="text-foreground hover:text-signal">
            Zarejestruj się
          </Link>
        </p>
      </div>
    </main>
  );
}
