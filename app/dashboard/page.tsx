import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function OverviewPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: videos } = await supabase
    .from("videos")
    .select("id, title, status, created_at")
    .eq("owner_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const { data: reviews } = await supabase
    .from("ai_reviews")
    .select("viral_score, video_id")
    .in("video_id", videos?.map((v) => v.id) ?? []);

  const { data: campaigns } = await supabase
    .from("meta_ads_campaigns")
    .select("id, name, goal, status, daily_budget")
    .eq("owner_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const scores = reviews?.map((r) => r.viral_score).filter(Boolean) as number[];
  const avgScore = scores?.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null;

  const scoreByVideo = new Map(reviews?.map((r) => [r.video_id, r.viral_score]));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Przegląd</h1>
          <p className="text-sm text-muted">
            Cześć! Oto, co dzieje się w Twoim koncie.
          </p>
        </div>
        <Link
          href="/dashboard/studio"
          className="rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          + Prześlij wideo
        </Link>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard label="Śr. Viral Score" value={avgScore ? String(avgScore) : "—"} />
        <StatCard label="Kampanie Meta Ads" value={String(campaigns?.length ?? 0)} />
        <StatCard
          label="Aktywne kampanie"
          value={String(campaigns?.filter((c) => c.status === "active").length ?? 0)}
        />
        <StatCard label="Wideo w bibliotece" value={String(videos?.length ?? 0)} />
      </div>

      <div className="mb-6 rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="text-sm font-medium">Ostatnie wideo</span>
          <Link href="/dashboard/studio" className="text-xs text-muted hover:text-foreground">
            Zobacz wszystkie →
          </Link>
        </div>
        <div className="divide-y divide-border">
          {videos && videos.length > 0 ? (
            videos.map((v) => (
              <div key={v.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span>{v.title}</span>
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold">
                    {scoreByVideo.get(v.id) ?? "—"}
                  </span>
                  <span className="rounded-full bg-background px-2 py-1 text-xs text-muted">
                    {v.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-8 text-center text-sm text-muted">
              Nie masz jeszcze żadnych wideo. Prześlij pierwsze, aby zobaczyć
              Viral Score.
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="text-sm font-medium">Kampanie Meta Ads</span>
          <Link href="/dashboard/ads" className="text-xs text-muted hover:text-foreground">
            Zarządzaj →
          </Link>
        </div>
        <div className="divide-y divide-border">
          {campaigns && campaigns.length > 0 ? (
            campaigns.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span>{c.name}</span>
                <span className="rounded-full bg-background px-2 py-1 text-xs text-muted">
                  {c.status === "active" ? "Aktywna" : "Wersja robocza"}
                </span>
              </div>
            ))
          ) : (
            <div className="px-5 py-8 text-center text-sm text-muted">
              Nie masz jeszcze kampanii. Zbuduj pierwszą w Meta Ads Autopilot.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold">{value}</p>
    </div>
  );
}
