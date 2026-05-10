import type { Top3DetailRow } from "@/lib/varderingStorage";

type VarderingStepTop3Props = {
  selected5: string[];
  top3: string[];
  top3Details: Top3DetailRow[];
  onSelectTop3: (value: string) => void;
  onUpdateDetail: (
    value: string,
    field: "meaning" | "behavior" | "whenNotRespected",
    text: string,
  ) => void;
};

export function VarderingStepTop3({
  selected5,
  top3,
  top3Details,
  onSelectTop3,
  onUpdateDetail,
}: VarderingStepTop3Props) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">4. Rangordna topp 3</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          Välj dina 3 viktigaste värderingar från dina 5.
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {selected5.map((value) => {
            const index = top3.indexOf(value);
            const selected = index !== -1;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onSelectTop3(value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1 transition-colors ${
                  selected
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {selected && <span className="font-bold">{index + 1}.</span>}
                <span>{value}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-slate-500 font-medium mt-1">Valda: {top3.length} / 3</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-base font-semibold text-slate-800">Konkretisering av topp 3</h3>
        {top3.length > 0 && (
          <p className="text-sm text-slate-600">
            Dina valda topp 3: <span className="font-medium">{top3.join(", ")}</span>
          </p>
        )}
        {top3.length === 0 && (
          <p className="text-sm text-slate-500">
            Välj först dina 3 toppvärderingar ovan för att beskriva dem.
          </p>
        )}
        {top3.map((value, idx) => {
          const details =
            top3Details.find((d) => d.value === value) ?? {
              value,
              meaning: "",
              behavior: "",
              whenNotRespected: "",
            };
          return (
            <div
              key={`top3-${idx}-${value}`}
              className="border border-slate-200 rounded-xl bg-slate-50/50 p-4 space-y-3"
            >
              <h4 className="font-semibold text-slate-800">{value}</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <label className="block text-slate-600 mb-1">Vad betyder detta för dig?</label>
                  <textarea
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300"
                    rows={2}
                    value={details.meaning}
                    onChange={(e) => onUpdateDetail(value, "meaning", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">Hur syns det i beteende?</label>
                  <textarea
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300"
                    rows={2}
                    value={details.behavior}
                    onChange={(e) => onUpdateDetail(value, "behavior", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    Vad händer när detta inte respekteras?
                  </label>
                  <textarea
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300"
                    rows={2}
                    value={details.whenNotRespected}
                    onChange={(e) =>
                      onUpdateDetail(value, "whenNotRespected", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
