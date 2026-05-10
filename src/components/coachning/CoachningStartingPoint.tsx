type CoachningStartingPointProps = {
  top3: string[];
  selected5: string[];
  reflection: string;
};

export function CoachningStartingPoint({
  top3,
  selected5,
  reflection,
}: CoachningStartingPointProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Din utgångspunkt</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {top3.map((v, i) => (
          <span
            key={v}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-800"
          >
            <span className="text-xs font-bold text-slate-400">{i + 1}</span>
            {v}
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Kärnvärden: {selected5.join(", ")}</p>
      {reflection.trim().length > 0 && (
        <details className="mt-4 rounded-lg border border-slate-100 bg-slate-50/80 text-sm">
          <summary className="cursor-pointer px-3 py-2 font-medium text-slate-700">
            Visa din reflektion från steg 1
          </summary>
          <p className="px-3 pb-3 text-slate-600 whitespace-pre-wrap">{reflection}</p>
        </details>
      )}
    </section>
  );
}
