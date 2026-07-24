import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, full_name, niche, platform_focus")
    .eq("id", user!.id)
    .single();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Ustawienia</h1>
      <p className="mb-8 text-sm text-muted">Konto, plan i integracje.</p>

      <div className="mb-6 rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-display text-sm font-bold">Konto</h2>
        <div className="space-y-2 text-sm">
          <Row label="E-mail" value={user?.email ?? "—"} />
          <Row label="Plan" value={profile?.plan ?? "starter"} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-2 font-display text-sm font-bold">Integracje reklamowe</h2>
        <p className="text-sm text-muted">
          Podłączenie konta Meta Business (do publikacji kampanii z Meta Ads
          Autopilot) pojawi się tutaj w kolejnym module.
        </p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border py-2 last:border-0">
      <span className="text-muted">{label}</span>
      <span>{value}</span>
    </div>
  );
}
