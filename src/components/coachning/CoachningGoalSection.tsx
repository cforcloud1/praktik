type CoachningGoalSectionProps = {
  top3: string[];
  coachingGoal: string;
  onCoachingGoalChange: (v: string) => void;
  goalLinkedValues: string[];
  onToggleGoalValue: (value: string) => void;
  showGoalAlignmentNudge: boolean;
  showGoalLinkedConfirmation: boolean;
};

export function CoachningGoalSection({
  top3,
  coachingGoal,
  onCoachingGoalChange,
  goalLinkedValues,
  onToggleGoalValue,
  showGoalAlignmentNudge,
  showGoalLinkedConfirmation,
}: CoachningGoalSectionProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">Mål kopplat till värderingar</h2>
        <p className="mt-1 text-sm text-slate-600">
          Vad vill du förändra eller förstärka? Markera vilka av dina tre viktigaste värderingar målet
          stödjer.
        </p>
      </div>
      <textarea
        className="w-full min-h-[100px] rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
        value={coachingGoal}
        onChange={(e) => onCoachingGoalChange(e.target.value)}
        placeholder="T.ex. tydligare ansvar i teamet, mer återhämtning, tydligare prioriteringar…"
      />
      <div className="flex flex-wrap gap-2">
        {top3.map((v) => {
          const on = goalLinkedValues.includes(v);
          return (
            <button
              key={`goal-link-${v}`}
              type="button"
              onClick={() => onToggleGoalValue(v)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                on
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
              }`}
            >
              {on ? "✓ " : ""}
              {v}
            </button>
          );
        })}
      </div>
      {showGoalAlignmentNudge && (
        <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200/80 rounded-xl px-4 py-3">
          Målet nämner inte dina kärnvärderingar och inget är markerat — vill du korta hur det hänger
          ihop med{" "}
          {top3.map((v, i) => (
            <span key={v}>
              {i > 0 && (i === top3.length - 1 ? " eller " : ", ")}
              <strong>{v}</strong>
            </span>
          ))}
          ?
        </p>
      )}
      {showGoalLinkedConfirmation && (
        <p className="text-sm text-slate-600">Målet är kopplat till dina prioriterade värderingar.</p>
      )}
    </section>
  );
}
