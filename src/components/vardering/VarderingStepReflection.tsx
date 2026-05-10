type VarderingStepReflectionProps = {
  reflection: string;
  onReflectionChange: (value: string) => void;
};

export function VarderingStepReflection({
  reflection,
  onReflectionChange,
}: VarderingStepReflectionProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">1. Reflektion</h2>
      <p className="text-slate-600 text-sm leading-relaxed">
        Skriv fritt kring dina värderingar. Du kan använda frågor som: När känner du dig mest stolt i
        ditt arbete? Vad gör dig frustrerad? Vad måste finnas på plats för att du ska prestera på
        topp?
      </p>
      <textarea
        className="w-full min-h-[160px] rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-transparent transition-shadow"
        value={reflection}
        onChange={(e) => onReflectionChange(e.target.value)}
        placeholder="Skriv din reflektion här..."
      />
      <p className="text-xs text-slate-500">Skriv minst några meningar för att gå vidare.</p>
    </section>
  );
}
