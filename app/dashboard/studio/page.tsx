"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ReviewResult = {
  viral_score: number;
  hook_quality: number;
  pacing_score: number;
  caption_feedback: string;
  structure_feedback: string;
  retention_risk: string;
  suggestions: string[];
};

type VideoRow = {
  id: string;
  title: string;
  platform: string;
  status: string;
  created_at: string;
};

export default function ContentStudioPage() {
  const supabase = createClient();
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("TikTok");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [videos, setVideos] = useState<VideoRow[]>([]);

  async function loadVideos() {
    const { data } = await supabase
      .from("videos")
      .select("id, title, platform, status, created_at")
      .order("created_at", { ascending: false });
    setVideos(data ?? []);
  }

  useEffect(() => {
    loadVideos();
  }, []);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, platform, context }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Coś poszło nie tak.");
        return;
      }

      setResult(data.review);
      setTitle("");
      setContext("");
      loadVideos();
    } catch {
      setError("Nie udało się połączyć z serwerem analizy.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold">Content Studio</h1>
        <p className="text-sm text-muted">
          Opisz wideo, a AI oceni jego potencjał viralowy i da Ci konkretne
          poprawki.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* FORM */}
        <form
          onSubmit={handleAnalyze}
          className="h-fit rounded-xl border border-border bg-surface p-6"
        >
          <div className="mb-4">
            <label className="mb-1 block text-xs text-muted">Tytuł wideo</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="np. hook_v3.mp4"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>
          <div className="mb-4">
            <label className="mb-1 block text-xs text-muted">Platforma</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            >
              <option>TikTok</option>
              <option>Instagram Reels</option>
              <option>YouTube Shorts</option>
            </select>
          </div>
          <div className="mb-5">
            <label className="mb-1 block text-xs text-muted">
              Opisz wideo (hook, o czym jest, jak wygląda montaż)
            </label>
            <textarea
              required
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={5}
              placeholder="Pierwsze 2 sekundy: pokazuję efekt końcowy. Potem szybki montaż kroków przygotowania. Napisy na dole ekranu przez całe wideo..."
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-signal"
            />
          </div>

          {error && <p className="mb-3 text-xs text-signal">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "AI analizuje..." : "Analizuj z AI"}
          </button>
          <p className="mt-3 text-xs text-muted">
            Wersja MVP: analiza opiera się na Twoim opisie wideo. Analiza
            realnego pliku (klatki + audio) to kolejny etap rozwoju.
          </p>
        </form>

        {/* RESULT */}
        <div className="rounded-xl border border-border bg-surface p-6">
          {!result && !loading && (
            <div className="flex h-full min-h-[240px] items-center justify-center text-center text-sm text-muted">
              Wynik analizy pojawi się tutaj.
            </div>
          )}
          {loading && (
            <div className="flex h-full min-h-[240px] items-center justify-center text-center text-sm text-muted">
              AI analizuje Twoje wideo...
            </div>
          )}
          {result && (
            <div>
              <div className="mb-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-signal">
                  {result.viral_score}
                </span>
                <span className="text-sm text-muted">/ 100 Viral Score</span>
              </div>
              <div className="mb-4 flex flex-wrap gap-2 text-xs">
                <Tag label={`Hook: ${result.hook_quality}/100`} />
                <Tag label={`Tempo: ${result.pacing_score}/100`} />
              </div>
              <FeedbackRow label="Napisy" value={result.caption_feedback} />
              <FeedbackRow label="Struktura" value={result.structure_feedback} />
              <FeedbackRow label="Ryzyko retencji" value={result.retention_risk} />
              <div className="mt-3">
                <p className="mb-2 text-xs font-medium text-muted">Sugestie AI</p>
                <ul className="space-y-1.5 text-sm">
                  {result.suggestions?.map((s, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-gold">✓</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LIBRARY */}
      <div className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-3 text-sm font-medium">
          Biblioteka wideo
        </div>
        <div className="divide-y divide-border">
          {videos.length > 0 ? (
            videos.map((v) => (
              <div key={v.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <div>
                  <p>{v.title}</p>
                  <p className="text-xs text-muted">{v.platform}</p>
                </div>
                <span className="rounded-full bg-background px-2 py-1 text-xs text-muted">
                  {v.status}
                </span>
              </div>
            ))
          ) : (
            <div className="px-5 py-8 text-center text-sm text-muted">
              Brak wideo — dodaj pierwsze powyżej.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-border bg-background px-2 py-1 text-muted">
      {label}
    </span>
  );
}

function FeedbackRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-3">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  );
}
