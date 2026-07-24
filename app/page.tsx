import Link from "next/link";

const FEATURES = [
  { icon: "⚡", title: "AI Viral Score", desc: "Ocena 0–100 oparta na hooku, tempie montażu, strukturze i szansie na utrzymanie uwagi." },
  { icon: "🎯", title: "AI Video Review", desc: "Mocne i słabe strony, ryzyko spadku retencji, sugestie do hooka, napisów i tytułu." },
  { icon: "📈", title: "Trend Discovery", desc: "Widzisz, jakie formaty i style montażu rosną w Twojej branży, zanim staną się oczywiste." },
  { icon: "🗂️", title: "Content Pipeline", desc: "Od pomysłu, przez montaż, po publikację — w jednym miejscu, z drag & drop." },
  { icon: "📣", title: "Meta Ads Autopilot", desc: "Wypełniasz cel, budżet i grupę docelową — AI konfiguruje i optymalizuje kampanię na Facebooku i Instagramie za Ciebie." },
  { icon: "🧰", title: "Marketing Toolkit", desc: "Generator hooków i skryptów, kalendarz publikacji i raporty — komplet narzędzi bez opuszczania platformy." },
];

const CASES = [
  { tag: "Fitness Reel", score: 91, quote: "Hook w pierwszej sekundzie jasno pokazuje efekt końcowy — bardzo silny wzorzec retencji dla tej niszy." },
  { tag: "E-commerce Ad", score: 64, quote: "Produkt pojawia się zbyt późno. Sugestia: przenieś pokaz produktu do pierwszych 3 sekund." },
  { tag: "Personal Brand Story", score: 78, quote: "Mocna narracja, ale tempo montażu spada w środkowej części — ryzyko utraty uwagi po 8 sekundzie." },
];

export default function HomePage() {
  return (
    <main>
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 px-6 py-4 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-display text-base font-bold tracking-tight">
            media<span className="text-signal">.viral</span>
          </span>
          <nav className="hidden items-center gap-8 text-sm text-muted sm:flex">
            <a href="#funkcje" className="hover:text-foreground">Funkcje</a>
            <a href="#analizy" className="hover:text-foreground">Przykłady</a>
            <a href="#cennik" className="hover:text-foreground">Cennik</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-muted hover:text-foreground">
              Zaloguj się
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-85"
            >
              Rozpocznij
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            AI Marketing Operating System dla twórców i marek
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Zamieniamy widzów w viralową armię.
          </h1>
          <p className="mt-5 max-w-md text-base text-muted">
            Prześlij wideo — dostajesz Viral Score i konkretne poprawki AI.
            Wypełnij dane kampanii — AI ustawia Twoje reklamy Meta Ads. Jedna
            platforma zamiast dziesięciu zakładek.
          </p>
          <p className="mt-3 max-w-md text-xs text-muted/70">
            Viral Score to szacunek oparty na mierzalnych cechach wideo, nie
            gwarancja liczby wyświetleń.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="rounded-lg bg-signal px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Zacznij tworzyć virale
            </Link>
            <a
              href="#jak-to-dziala"
              className="rounded-lg border border-border px-6 py-3 text-sm font-semibold hover:bg-surface"
            >
              Zobacz jak to działa
            </a>
          </div>
          <p className="mt-4 text-xs text-muted">Plany od 99 zł/mies. &middot; Anuluj w każdej chwili</p>
        </div>

        {/* MOCKUP */}
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-2xl shadow-black/50">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="ml-2 font-mono text-xs text-muted/60">ai-review — hook_v3.mp4</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[9/13] overflow-hidden rounded-lg border border-border bg-background">
              <svg viewBox="0 0 200 290" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="tb" x1="0" y1="0" x2="200" y2="290" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#241b3a" />
                    <stop offset="0.55" stopColor="#4a2350" />
                    <stop offset="1" stopColor="#5c2a2f" />
                  </linearGradient>
                </defs>
                <rect width="200" height="290" fill="url(#tb)" />
                <circle cx="100" cy="92" r="30" fill="#0f0f14" opacity="0.85" />
                <path d="M50 210 C50 160 70 140 100 140 C130 140 150 160 150 210 L150 230 L50 230 Z" fill="#0f0f14" opacity="0.85" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur">▶</span>
              </span>
              <span className="absolute bottom-2.5 right-2.5 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white">0:24</span>
              <span className="absolute bottom-0 left-0 h-[3px] w-[62%] bg-gradient-to-r from-accent to-signal" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="mb-1.5 text-[11px] uppercase tracking-wide text-muted/60">Viral Score</p>
              <p className="mb-1 font-display text-4xl font-extrabold">
                87<span className="text-lg font-normal text-muted/60">/100</span>
              </p>
              <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-border">
                <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-accent to-signal" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded border border-green-500/25 bg-background px-2 py-1 text-[11px] text-green-400">Hook: mocny</span>
                <span className="rounded border border-border bg-background px-2 py-1 text-[11px] text-muted">Tempo: dobre</span>
              </div>
            </div>
          </div>
          <div className="mt-4 border-t border-border pt-3.5 text-xs text-muted">
            <strong className="text-foreground">Sugestia AI:</strong> skróć
            pierwsze 2 sekundy — hook traci tempo przed przejściem do sedna.
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <div className="border-y border-border py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-10 px-6">
          {["TikTok", "Instagram Reels", "YouTube Shorts"].map((p) => (
            <span key={p} className="font-display text-sm font-bold text-muted/50">
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section id="funkcje" className="mx-auto max-w-6xl px-6 py-24">
        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-wider text-signal">
          Co robi produkt
        </span>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Viral to nie zgadywanie. To dane.
        </h2>
        <p className="mt-2 max-w-lg text-muted">
          Content i reklamy w jednym miejscu — zamiast pięciu rozproszonych
          narzędzi.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-border/80 bg-background text-base">
                {f.icon}
              </div>
              <h3 className="font-display font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="jak-to-dziala" className="mx-auto max-w-6xl px-6 py-24">
        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-wider text-signal">
          Jak to działa
        </span>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Od pomysłu do publikacji.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-4">
          {[
            ["01", "Prześlij wideo", "Dodajesz materiał z platformą docelową i kontekstem."],
            ["02", "AI analizuje", "System ocenia hook, tempo, strukturę i retencję."],
            ["03", "Dostajesz poprawki", "Konkretne sugestie do hooka, napisów i montażu."],
            ["04", "Publikujesz pewniej", "Wiesz, dlaczego wideo ma zadziałać."],
          ].map(([n, t, d]) => (
            <div key={n}>
              <span className="font-display text-xs font-bold text-gold">{n}</span>
              <h3 className="mt-2 font-display font-bold">{t}</h3>
              <p className="mt-1.5 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="analizy" className="mx-auto max-w-6xl px-6 py-24">
        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-wider text-signal">
          Przykładowe analizy
        </span>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Zobacz, jak AI ocenia różne typy contentu.
        </h2>
        <p className="mt-2 max-w-lg text-muted">
          Trzy przykładowe wyniki AI Video Review — ilustracja tego, co
          dostaniesz po przesłaniu własnego materiału.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CASES.map((c) => (
            <div key={c.tag} className="rounded-xl border border-border bg-surface p-6">
              <span className="mb-3 inline-block rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted/70">
                {c.tag}
              </span>
              <div className="mb-3 flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold">{c.score}</span>
                <span className="text-xs text-muted/60">/ 100 Viral Score</span>
              </div>
              <p className="border-l-2 border-border pl-3 text-sm text-muted">
                &ldquo;{c.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted/60">
          Przykłady ilustracyjne, prezentujące format i styl analizy AI Video
          Review — nie wyniki rzeczywistych klientów.
        </p>
      </section>

      {/* PRICING */}
      <section id="cennik" className="border-t border-border bg-surface/40 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-wider text-signal">
              Cennik
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Wybierz plan. Rośnij, kiedy jesteś gotowy.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-background p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">Starter</p>
              <p className="mt-2 font-display text-4xl font-extrabold">99 zł<span className="text-sm font-normal text-muted"> / mies.</span></p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                <li>✓ 10 analiz AI Viral Score / mies.</li>
                <li>✓ Podstawowy AI Video Review</li>
                <li>✓ 1 platforma</li>
                <li>✓ Kreator kampanii Meta Ads (podstawowy)</li>
                <li>✕ Trend Discovery</li>
              </ul>
              <Link href="/register" className="mt-6 block rounded-lg border border-border py-2.5 text-center text-sm font-semibold hover:bg-surface">
                Wybierz Starter
              </Link>
            </div>

            <div className="rounded-xl border border-signal/50 bg-background p-6">
              <span className="mb-2 inline-block text-[11px] font-bold uppercase tracking-wide text-signal">Najpopularniejszy</span>
              <p className="text-xs font-bold uppercase tracking-wide text-muted">Creator Pro</p>
              <p className="mt-2 font-display text-4xl font-extrabold">200 zł<span className="text-sm font-normal text-muted"> / mies.</span></p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                <li>✓ Analizy AI bez limitu</li>
                <li>✓ Pełny AI Video Review + sugestie hooków</li>
                <li>✓ Trend Discovery</li>
                <li>✓ Meta Ads Autopilot — kampanie z potencjałem milionowych zasięgów</li>
                <li>✓ Wszystkie platformy</li>
              </ul>
              <Link href="/register" className="mt-6 block rounded-lg bg-signal py-2.5 text-center text-sm font-semibold text-white hover:opacity-90">
                Wybierz Creator Pro
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-background p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">Agencja</p>
              <p className="mt-2 font-display text-2xl font-extrabold">Indywidualnie</p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                <li>✓ Wielu klientów i członków zespołu</li>
                <li>✓ Meta Ads Autopilot dla wszystkich klientów</li>
                <li>✓ Client Portal i raporty</li>
                <li>✓ Priorytetowe wsparcie</li>
              </ul>
              <Link href="/register" className="mt-6 block rounded-lg border border-border py-2.5 text-center text-sm font-semibold hover:bg-surface">
                Porozmawiajmy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted sm:flex-row">
          <span>© 2026 media.viral</span>
          <span>Create. Optimize. Go viral.</span>
        </div>
      </footer>
    </main>
  );
}
