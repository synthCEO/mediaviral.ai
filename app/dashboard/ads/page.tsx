"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type VideoOption = { id: string; title: string };
type Campaign = {
  id: string;
  name: string;
  goal: string;
  status: string;
  daily_budget: number;
  ai_summary: string | null;
  ad_copy: string | null;
};

const GOALS = [
  { value: "traffic", label: "Ruch na stronę", icon: "🌐" },
  { value: "conversions", label: "Konwersje", icon: "🛒" },
  { value: "awareness", label: "Świadomość marki", icon: "📢" },
];

export default function MetaAdsPage() {
  const supabase = createClient();
  const [showWizard, setShowWizard] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [videos, setVideos] = useState<VideoOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<Campaign | null>(null);

  const [form, setForm] = useState({
    name: "",
    goal: "traffic",
    videoId: "",
    dailyBudget: "",
    durationDays: "",
    ageMin: "18",
    ageMax: "34",
    location: "",
    interests: "",
    adCopyDraft: "",
  });

  async function loadData() {
    const { data: c } = await supabase
      .from("meta_ads_campaigns")
      .select("id, name, goal, status, daily_budget, ai_summary, ad_copy")
      .order("created_at", { ascending: false });
    setCampaigns(c ?? []);

    const { data: v } = await supabase.from("videos").select("id, title");
    setVideos(v ?? []);
  }

  useEffect(() => {
    loadData();
  }, []);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setLastResult(null);

    const selectedVideo = videos.find((v) => v.id === form.videoId);

    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          goal: form.goal,
          videoId: form.videoId || null,
          videoTitle: selectedVideo?.title,
          dailyBudget: Number(form.dailyBudget),
          durationDays: form.durationDays ? Number(form.durationDays) : null,
          ageMin: Number(form.ageMin),
          ageMax: Number(form.ageMax),
          location: form.location,
          interests: form.interests,
          adCopyDraft: form.adCopyDraft,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Coś poszło nie tak.");
        return;
      }

      setLastResult(data.campaign);
      setShowWizard(false);
      setForm({
        name: "",
        goal: "traffic",
        videoId: "",
        dailyBudget: "",
        durationDays: "",
        ageMin: "18",
        ageMax: "34",
        location: "",
        interests: "",
        adCopyDraft: "",
      });
      loadData();
    } catch {
      setError("Nie udało się połączyć z serwerem.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Meta Ads Autopilot</h1>
          <p className="text-sm text-muted">
            Wypełnij dane — AI zbuduje strategię kampanii na Facebooku i
            Instagramie.
          </p>
        </div>
        <button
          onClick={() => setShowWizard((s) => !s)}
          className="rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          {showWizard ? "Anuluj" : "+ Nowa kampania"}
        </button>
      </div>

      {lastResult && (
        <div className="mb-6 rounded-xl border border-signal/40 bg-surface p-5">
          <p className="mb-1 text-xs font-medium text-signal">
            Kampania utworzona ✓ (wersja robocza)
          </p>
          <p className="mb-3 font-display text-lg font-bold">{lastResult.name}</p>
          <p className="mb-2 text-sm text-muted">
            <strong className="text-foreground">Strategia AI:</strong>{" "}
            {lastResult.ai_summary}
          </p>
          <p className="text-sm text-muted">
            <strong className="text-foreground">Tekst reklamy:</strong>{" "}
            {lastResult.ad_copy}
          </p>
        </div>
      )}

      {showWizard && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-border bg-surface p-6"
        >
          <div className="mb-5">
            <label className="mb-1 block text-xs text-muted">Nazwa kampanii</label>
            <input
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="np. Promocja — hook_v3.mp4"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-xs text-muted">Cel kampanii</label>
            <div className="grid grid-cols-3 gap-2">
              {GOALS.map((g) => (
                <button
                  type="button"
                  key={g.value}
                  onClick={() => update("goal", g.value)}
                  className={`rounded-lg border p-3 text-center text-xs font-medium transition ${
                    form.goal === g.value
                      ? "border-signal bg-signal/10"
                      : "border-border hover:border-muted"
                  }`}
                >
                  <div className="mb-1 text-lg">{g.icon}</div>
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs text-muted">Budżet dzienny (zł)</label>
              <input
                required
                type="number"
                value={form.dailyBudget}
                onChange={(e) => update("dailyBudget", e.target.value)}
                placeholder="50"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Czas trwania (dni)</label>
              <input
                type="number"
                value={form.durationDays}
                onChange={(e) => update("durationDays", e.target.value)}
                placeholder="14"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Wiek od</label>
              <input
                type="number"
                value={form.ageMin}
                onChange={(e) => update("ageMin", e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Wiek do</label>
              <input
                type="number"
                value={form.ageMax}
                onChange={(e) => update("ageMax", e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
            <div className="col-span-2">
              <label className="mb-1 block text-xs text-muted">Lokalizacja</label>
              <input
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="np. Polska, miasta 100k+"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
            <div className="col-span-2">
              <label className="mb-1 block text-xs text-muted">Zainteresowania / branża</label>
              <input
                value={form.interests}
                onChange={(e) => update("interests", e.target.value)}
                placeholder="np. fitness, zdrowy styl życia"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1 block text-xs text-muted">
              Wideo do promocji (opcjonalnie)
            </label>
            <select
              value={form.videoId}
              onChange={(e) => update("videoId", e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            >
              <option value="">— bez konkretnego wideo —</option>
              {videos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className="mb-1 block text-xs text-muted">
              Tekst reklamy (opcjonalnie — zostaw puste, a AI go napisze)
            </label>
            <textarea
              value={form.adCopyDraft}
              onChange={(e) => update("adCopyDraft", e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>

          {error && <p className="mb-3 text-xs text-signal">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "AI konfiguruje kampanię..." : "Wygeneruj kampanię z AI →"}
          </button>
        </form>
      )}

      <div className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-3 text-sm font-medium">
          Twoje kampanie
        </div>
        <div className="divide-y divide-border">
          {campaigns.length > 0 ? (
            campaigns.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <div>
                  <p>{c.name}</p>
                  <p className="text-xs text-muted">{c.daily_budget} zł / dzień</p>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    c.status === "active"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-background text-muted"
                  }`}
                >
                  {c.status === "active" ? "Aktywna" : "Wersja robocza"}
                </span>
              </div>
            ))
          ) : (
            <div className="px-5 py-8 text-center text-sm text-muted">
              Brak kampanii — zbuduj pierwszą powyżej.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
