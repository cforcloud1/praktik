import { VALUE_CATEGORIES, VALUES } from "@/lib/varderingCatalog";

type VarderingStepPick10Props = {
  selected10: string[];
  onToggle: (valueName: string) => void;
};

export function VarderingStepPick10({ selected10, onToggle }: VarderingStepPick10Props) {
  return (
    <section className="space-y-5">
      <h2 className="text-lg font-semibold text-slate-800">2. Välj 10 viktiga värderingar</h2>
      <p className="text-slate-600 text-sm leading-relaxed">
        Välj exakt 10 värderingar som känns viktigast för dig just nu. Värderingarna är grupperade
        efter kategori.
      </p>
      <p className="text-sm text-slate-500 font-medium">Valda: {selected10.length} / 10</p>
      <div className="space-y-5">
        {VALUE_CATEGORIES.map((cat) => (
          <div key={cat} className="space-y-2">
            <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {VALUES.filter((v) => v.category === cat).map((item) => {
                const selected = selected10.includes(item.name);
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.description}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onToggle(item.name);
                    }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selected
                        ? "bg-slate-700 text-white shadow-sm"
                        : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-500 font-medium">Valda: {selected10.length} / 10</p>
    </section>
  );
}
