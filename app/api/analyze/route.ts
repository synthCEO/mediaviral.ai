import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ------------------------------------------------------------
// UWAGA (wersja MVP):
// Ta analiza opiera się na opisie/kontekście podanym przez
// użytkownika (temat, hook, platforma), NIE na realnej analizie
// klatek wideo ani transkrypcji audio. To świadomy wybór na start,
// żeby szybko przetestować produkt z realnymi użytkownikami.
//
// Pełna wersja (kolejny moduł) będzie:
// 1. Ekstrahować klatki z przesłanego pliku wideo
// 2. Transkrybować ścieżkę audio
// 3. Przekazywać obrazy + transkrypcję do Claude (multimodal)
// ------------------------------------------------------------

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Musisz być zalogowany." }, { status: 401 });
  }

  const body = await req.json();
  const { title, platform, context } = body as {
    title: string;
    platform: string;
    context: string;
  };

  if (!title || !platform || !context) {
    return NextResponse.json(
      { error: "Brakuje wymaganych pól (tytuł, platforma, opis)." },
      { status: 400 }
    );
  }

  // 1. Tworzymy rekord wideo
  const { data: video, error: videoError } = await supabase
    .from("videos")
    .insert({
      owner_id: user.id,
      title,
      platform,
      status: "review",
    })
    .select()
    .single();

  if (videoError || !video) {
    return NextResponse.json(
      { error: videoError?.message ?? "Nie udało się zapisać wideo." },
      { status: 500 }
    );
  }

  // 2. Wywołujemy Claude z prośbą o strukturalną ocenę
  const prompt = `Jesteś ekspertem od treści krótkoformatowych (TikTok, Instagram Reels, YouTube Shorts). Oceń poniższy opis wideo i zwróć TYLKO obiekt JSON (bez markdown, bez dodatkowego tekstu) w dokładnie takim kształcie:

{
  "viral_score": <liczba 0-100>,
  "hook_quality": <liczba 0-100>,
  "pacing_score": <liczba 0-100>,
  "caption_feedback": "<krótka ocena napisów/tekstu, po polsku>",
  "structure_feedback": "<krótka ocena struktury wideo, po polsku>",
  "retention_risk": "<krótki opis ryzyka utraty uwagi, po polsku>",
  "suggestions": ["<konkretna sugestia 1>", "<konkretna sugestia 2>", "<konkretna sugestia 3>"]
}

Platforma docelowa: ${platform}
Tytuł wideo: ${title}
Opis / kontekst od twórcy: ${context}

Bądź konkretny i szczery — nie zawyżaj ocen bez powodu.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  let parsed;
  try {
    const raw = (textBlock as any)?.text ?? "{}";
    const cleaned = raw.replace(/```json|```/g, "").trim();
    parsed = JSON.parse(cleaned);
  } catch {
    return NextResponse.json(
      { error: "AI zwróciło nieprawidłowy format odpowiedzi. Spróbuj ponownie." },
      { status: 502 }
    );
  }

  // 3. Zapisujemy wynik analizy
  const { data: review, error: reviewError } = await supabase
    .from("ai_reviews")
    .insert({
      video_id: video.id,
      viral_score: parsed.viral_score,
      hook_quality: parsed.hook_quality,
      pacing_score: parsed.pacing_score,
      caption_feedback: parsed.caption_feedback,
      structure_feedback: parsed.structure_feedback,
      retention_risk: parsed.retention_risk,
      suggestions: parsed.suggestions,
      model_version: "claude-sonnet-4-6-v1",
    })
    .select()
    .single();

  if (reviewError) {
    return NextResponse.json({ error: reviewError.message }, { status: 500 });
  }

  return NextResponse.json({ video, review });
}
