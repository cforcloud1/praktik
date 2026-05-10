type CoachningReflectionQuestionsProps = {
  top3: string[];
};

export function CoachningReflectionQuestions({ top3 }: CoachningReflectionQuestionsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-3">
      <h2 className="text-lg font-semibold text-slate-800">Reflektionsfrågor</h2>
      <p className="text-sm text-slate-600">
        Utgå från din topp tre — använd frågorna i egen takt eller i samtal med någon du litar på.
      </p>
      <ul className="space-y-3 text-sm text-slate-700">
        {top3.map((v) => (
          <li
            key={`coach-q-${v}`}
            className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3"
          >
            <span className="text-slate-300 shrink-0 font-serif">·</span>
            <span>
              Vad betyder <strong>{v}</strong> för dig i praktiken den här veckan — ett beteende du vill
              förstärka?
            </span>
          </li>
        ))}
        {top3.length >= 2 && (
          <li className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
            <span className="text-slate-300 shrink-0 font-serif">·</span>
            <span>
              Om {top3.join(", ")} drar åt olika håll i ett beslut — vad väljer du först, och varför?
            </span>
          </li>
        )}
      </ul>
    </section>
  );
}
