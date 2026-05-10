import { ConflictAnalysisPanel } from "@/components/ConflictAnalysisPanel";

type CoachningConflictSectionProps = {
  hasProfile: boolean;
  conflictAnalysisLoading: boolean;
  conflictAnalysisError: string | null;
  conflictAnalysisText: string | null;
  onConflictGenerate: () => void;
};

export function CoachningConflictSection({
  hasProfile,
  conflictAnalysisLoading,
  conflictAnalysisError,
  conflictAnalysisText,
  onConflictGenerate,
}: CoachningConflictSectionProps) {
  return (
    <ConflictAnalysisPanel
      variant="coach"
      leading={
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Individ & team
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Spänningar och konflikter i värderingar (AI)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Generera ett utforskande underlag kring möjliga spänningar mellan dina valda värden (särskilt
            topp tre) och vad som kan bli utmanande i samarbete med andra som lyfter andra värden. Körs
            lokalt via Ollama.
          </p>
        </div>
      }
      onGenerate={onConflictGenerate}
      loading={conflictAnalysisLoading}
      disabled={!hasProfile}
      generateLabel="Generera konfliktanalys"
      error={conflictAnalysisError}
      analysisText={conflictAnalysisText}
      footerHint={
        <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-slate-200 pl-3">
          Om knappen säger att värdekatalog saknas: öppna rapporten (/) och gå till steg 5 en gång, så
          sparas katalogen i webbläsaren och kan återanvändas här.
        </p>
      }
    />
  );
}
