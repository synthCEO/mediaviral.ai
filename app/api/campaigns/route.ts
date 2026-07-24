import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Musisz być zalogowany." }, { status: 401 });
  }

  const body = await req.json();
  const {
    name,
    goal,
    videoId,
    videoTitle,
    dailyBudget,
    durationDays,
    ageMin,
    ageMax,
    location,
    interests,
    adCopyDraft,
  } = body;

  if (!name || !goal || !dailyBudget) {
    return NextResponse.json(
      { error: "Uzupełnij nazwę, cel kampanii i budżet dzienny." },
      { status: 400 }
    );
  }

  const goalLabels: Record<string, string> = {
    traffic: "Ruch na stronę",
    conversions: "Konwersje",
    awareness: "Świadomość marki",
  };

  const prompt = `Jesteś ekspertem od kampanii Meta Ads (Facebook/Instagram). Na podstawie poniższych danych wygeneruj TYLKO obiekt JSON (bez markdown, bez dodatkowego tekstu):

{
  "ad_copy": "<tekst reklamy po polsku, max 3 zdania, angażujący>",
  "ai_summary": "<2-3 zdania podsumowania strategii i dlaczego te ustawienia mają sens dla podanego celu i budżetu>"
}

Dane kampanii:
- Cel: ${goalLabels[goal] ?? goal}
- Promowane wideo: ${videoTitle ?? "brak (kampania bez konkretnego wideo)"}
- Budżet dzienny: ${dailyBudget} zł
- Czas trwania: ${durationDays ?? "nieokreślony"} dni
- Grupa wiekowa: ${ageMin ?? "?"}–${ageMax ?? "?"}
- Lokalizacja: ${location ?? "nieokreślona"}
- Zainteresowania: ${interests ?? "nieokreślone"}
- Szkic tekstu od użytkownika (opcjonalnie): ${adCopyDraft ?? "brak, zaproponuj własny"}`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 600,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  let parsed;
  try {
    const raw = (textBlock as any)?.text ?? "{}";
    parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    return NextResponse.json(
      { error: "AI zwróciło nieprawidłowy format. Spróbuj ponownie." },
      { status: 502 }
    );
  }

  const { data: campaign, error } = await supabase
    .from("meta_ads_campaigns")
    .insert({
      owner_id: user.id,
      video_id: videoId || null,
      name,
      goal,
      status: "draft",
      daily_budget: dailyBudget,
      duration_days: durationDays || null,
      target_age_min: ageMin || null,
      target_age_max: ageMax || null,
      target_location: location || null,
      target_interests: interests || null,
      ad_copy: parsed.ad_copy,
      ai_summary: parsed.ai_summary,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // ------------------------------------------------------------
  // TODO — REALNA PUBLIKACJA NA META MARKETING API:
  // Tu, po potwierdzeniu przez użytkownika, wywołalibyśmy Meta
  // Marketing API (Campaign, AdSet, Ad, Creative) używając
  // access tokenu z konta reklamowego użytkownika (Meta Business).
  // Wymaga to: aplikacji Meta for Developers, uprawnień ads_management,
  // oraz podłączenia konta reklamowego użytkownika w Ustawieniach.
  // Na razie kampania zapisuje się jako "draft" w naszej bazie.
  // ------------------------------------------------------------

  return NextResponse.json({ campaign });
}
