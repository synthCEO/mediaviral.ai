"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Przegląd", icon: "◱" },
  { href: "/dashboard/studio", label: "Content Studio", icon: "🎬" },
  { href: "/dashboard/ads", label: "Meta Ads Autopilot", icon: "📣" },
  { href: "/dashboard/analytics", label: "Analityka", icon: "📊" },
  { href: "/dashboard/settings", label: "Ustawienia", icon: "⚙️" },
];

const PLAN_LABELS: Record<string, string> = {
  starter: "Starter",
  creator_pro: "Creator Pro",
  agency: "Agencja",
};

export function SidebarNav({ plan }: { plan: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <aside className="flex h-screen flex-col border-r border-border bg-surface p-4">
      <Link href="/" className="mb-6 flex items-center gap-2 px-2 pt-2 font-display text-base font-bold">
        media<span className="text-signal">.viral</span>
      </Link>

      <ul className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? "bg-background text-foreground"
                    : "text-muted hover:bg-background hover:text-foreground"
                }`}
              >
                <span className="w-4 text-center">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mb-3 rounded-lg border border-border bg-background p-3">
        <p className="text-xs text-muted">Twój plan</p>
        <p className="mt-0.5 font-display text-sm font-bold">
          {PLAN_LABELS[plan] ?? "Starter"}
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-lg px-3 py-2 text-left text-xs text-muted hover:bg-background hover:text-foreground"
      >
        Wyloguj się
      </button>
    </aside>
  );
}
