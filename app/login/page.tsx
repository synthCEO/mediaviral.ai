import { LoginForm } from "@/components/auth/login-form";

// Wyłącza statyczne generowanie tej strony w trakcie builda —
// naprawia błąd "Invalid supabaseUrl" podczas kompilacji na Vercel.
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return <LoginForm />;
}
