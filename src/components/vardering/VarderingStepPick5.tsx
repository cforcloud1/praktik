type VarderingStepPick5Props = {
  selected10: string[];
  selected5: string[];
  onToggle: (valueName: string) => void;
};

export function VarderingStepPick5({
  selected10,
  selected5,
  onToggle,
}: VarderingStepPick5Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">3. Reducera till 5</h2>
      <p className="text-slate-600 text-sm leading-relaxed">
        Välj 5 av dina 10 som verkligen är dina kärnvärden.
      </p>
      <p className="text-sm text-slate-500 font-medium">Valda: {selected5.length} / 5</p>
      {selected10.length === 0 ? (
        <p className="text-amber-800 bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-sm">
          Inga värderingar att välja bland. Gå tillbaka till steg 2 och välj 10 värderingar först.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {selected10.map((value, index) => {
            const selected = selected5.includes(value);
            return (
              <button
                key={`step3-${index}-${value}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggle(value);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  selected
                    ? "bg-teal-600 text-white shadow-sm"
                    : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {value}
              </button>
            );
          })}
        </div>
      )}
      <p className="text-sm text-slate-500 font-medium">Valda: {selected5.length} / 5</p>
    </section>
  );
}
