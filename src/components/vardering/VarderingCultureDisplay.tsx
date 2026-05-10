import { CULTURE_TYPES, type CultureTypeId } from "@/lib/varderingCatalog";

type VarderingCultureDisplayProps = {
  cultureTypeId: CultureTypeId;
};

export function VarderingCultureDisplay({ cultureTypeId }: VarderingCultureDisplayProps) {
  const ct = CULTURE_TYPES.find((c) => c.id === cultureTypeId);
  if (!ct) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
      <p className="text-slate-800">
        <span className="font-semibold">Kulturindikation:</span> {ct.name}
      </p>
      <p className="text-slate-600">{ct.description}</p>
      <div className="grid gap-3 sm:grid-cols-2 pt-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Styrkor</p>
          <ul className="mt-1 list-disc pl-5 text-slate-700">
            {ct.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Risker att bevaka
          </p>
          <ul className="mt-1 list-disc pl-5 text-slate-700">
            {ct.risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
