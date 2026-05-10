export function CoachningIntroHeader() {
  return (
    <header className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Efter kartläggningen</p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">Coachning</h1>
      <p className="mt-2 text-slate-600 text-sm leading-relaxed max-w-xl">
        Arbeta vidare utifrån din värderingsprofil: tydliga mål, strukturerade reflektionsfrågor och valfri{" "}
        <span className="text-slate-800 font-medium">AI-coachning</span> som körs lokalt på din dator när du
        väljer att använda den.
      </p>
    </header>
  );
}
