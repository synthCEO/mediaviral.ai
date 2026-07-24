# media.viral

AI Marketing Operating System dla twórców treści krótkoformatowych i marek.

## Co jest zbudowane w tej wersji

**Strona publiczna (`/`)**
- Hero z kartą produktu (przykładowy Viral Score 87/100)
- Funkcje: AI Viral Score, AI Video Review, Trend Discovery, Content Pipeline,
  Meta Ads Autopilot, Marketing Toolkit
- Przykładowe analizy (3 ilustracyjne case studies)
- Cennik: Starter 99 zł, Creator Pro 200 zł, Agencja (indywidualnie)

**Auth**
- Rejestracja i logowanie e-mailem + hasłem (Supabase Auth)

**Dashboard (`/dashboard`, chroniony logowaniem)**
- **Przegląd** — statystyki konta, ostatnie wideo, ostatnie kampanie
- **Content Studio** — formularz opisu wideo → realna analiza AI (Claude) →
  Viral Score, feedback, sugestie. Wynik i wideo zapisują się w bazie.
- **Meta Ads Autopilot** — kreator kampanii (cel, budżet, grupa docelowa,
  wideo do promocji) → AI (Claude) generuje strategię i tekst reklamy →
  zapisuje kampanię jako "wersja robocza" w bazie
- **Analityka** i **Ustawienia** — szkielety pod kolejne moduły

## Ważne świadome uproszczenia (do rozbudowy)

1. **AI Video Review to wersja MVP** — analiza opiera się na opisie wideo
   podanym przez użytkownika, nie na realnej analizie klatek/audio pliku.
   Pełna wersja (ekstrakcja klatek + transkrypcja + Claude multimodal) to
   kolejny moduł — świadomie odłożony, żeby szybciej przetestować produkt.
2. **Meta Ads Autopilot nie publikuje realnych kampanii na Facebooku.**
   Generuje strategię i zapisuje kampanię jako "draft" w naszej bazie.
   Prawdziwa publikacja wymaga: konta Meta Business, aplikacji Meta for
   Developers i uprawnień `ads_management` — miejsce na to wywołanie jest
   oznaczone komentarzem `TODO` w `app/api/campaigns/route.ts`.
3. **Płatności (Stripe) nie są jeszcze podłączone.** Przyciski cennika
   prowadzą do rejestracji; `profiles.plan` domyślnie ustawia się na
   `starter` i na razie trzeba by je zmieniać ręcznie w bazie, dopóki nie
   dodamy Stripe Checkout jako osobny moduł.

## Jak uruchomić

1. Załóż darmowy projekt na [supabase.com](https://supabase.com)
2. W **Authentication → Providers → Email** wyłącz "Confirm email", jeśli
   chcesz logować się od razu po rejestracji bez klikania linku (przydatne
   do testów lokalnych)
3. Skopiuj `.env.local.example` do `.env.local` i uzupełnij:
   - dane z Supabase (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - swój klucz `ANTHROPIC_API_KEY` (z console.anthropic.com)
4. W SQL Editorze Supabase uruchom zawartość `supabase/schema.sql`
5. Zainstaluj zależności:
   ```
   npm install
   ```
6. Uruchom lokalnie:
   ```
   npm run dev
   ```
7. Wejdź na `http://localhost:3000`, zarejestruj się, prześlij pierwsze
   wideo w Content Studio i zbuduj pierwszą kampanię w Meta Ads Autopilot

## Plan modułów (kolejność budowy)

1. ✅ Fundament — auth, model danych, dashboard
2. ✅ Strona marketingowa + logowanie hasłem
3. ✅ Content Studio — AI Video Review (wersja MVP, na opisie)
4. ✅ Meta Ads Autopilot — kreator kampanii + strategia AI
5. 🔜 Płatności — Stripe Checkout + webhooki aktualizujące `profiles.plan`
6. 🔜 Pełna analiza wideo — ekstrakcja klatek + transkrypcja + Claude multimodal
7. 🔜 Realna integracja z Meta Marketing API (publikacja kampanii)
8. 🔜 Analytics — integracje z TikTok/Instagram/YouTube API
9. 🔜 Rozszerzenie do multi-tenancy (agencje, zespoły, Client Portal)

Zasada: budujemy i weryfikujemy jeden moduł na raz, zanim przejdziemy dalej.
