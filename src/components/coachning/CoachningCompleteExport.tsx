type CoachningCompleteExportProps = {
  coachingCompletedAt: string | null;
  exportError: string | null;
  onMarkComplete: () => void;
  onExportWord: () => void;
  onExportPdf: () => void;
};

export function CoachningCompleteExport({
  coachingCompletedAt,
  exportError,
  onMarkComplete,
  onExportWord,
  onExportPdf,
}: CoachningCompleteExportProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-4 ring-1 ring-slate-900/[0.04]">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Spara &amp; exportera
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">När du är klar</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Mål och svar sparas automatiskt i denna webbläsare. När du är färdig kan du markera passet som
          avslutat och ladda ner en sammanfattning som Word eller PDF.
        </p>
      </div>
      {coachingCompletedAt ? (
        <p className="text-xs text-slate-600 rounded-lg border border-emerald-100 bg-emerald-50/80 px-4 py-3">
          Coachning markerad klar:{" "}
          <span className="font-medium text-emerald-950">
            {new Date(coachingCompletedAt).toLocaleString("sv-SE", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </p>
      ) : null}
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:flex-wrap">
        <button
          type="button"
          onClick={onMarkComplete}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium shadow-sm hover:bg-slate-50 transition-colors"
        >
          Jag är klar med coachningen
        </button>
        <button
          type="button"
          onClick={() => void onExportWord()}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 transition-colors"
        >
          Ladda ner Word (.docx)
        </button>
        <button
          type="button"
          onClick={onExportPdf}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 transition-colors"
        >
          Ladda ner PDF
        </button>
      </div>
      {exportError ? (
        <p className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3 whitespace-pre-wrap">
          {exportError}
        </p>
      ) : null}
      <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-slate-200 pl-3">
        Exporten innehåller din profil, reflektion, mål, AI-frågor och dina svar samt eventuell konfliktanalys.
        Byt webbläsare eller rensa lagring om du behöver ett rent arkiv.
      </p>
    </section>
  );
}
