type VarderingStepFooterProps = {
  step: number;
  onPrev: () => void;
  onNext: () => void;
  onShowReport: () => void;
  canGoNext: boolean;
  canShowReport: boolean;
};

export function VarderingStepFooter({
  step,
  onPrev,
  onNext,
  onShowReport,
  canGoNext,
  canShowReport,
}: VarderingStepFooterProps) {
  return (
    <footer className="flex items-center justify-between pt-6 mt-2 border-t border-slate-100">
      <button
        type="button"
        onClick={onPrev}
        disabled={step === 1}
        className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Tillbaka
      </button>
      {step < 5 && (
        <div className="flex items-center gap-3">
          {step === 4 ? (
            <button
              type="button"
              onClick={onShowReport}
              disabled={!canShowReport}
              className="px-5 py-2.5 rounded-xl bg-slate-700 text-white text-sm font-medium shadow-sm hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Visa rapport
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              className="px-5 py-2.5 rounded-xl bg-slate-700 text-white text-sm font-medium shadow-sm hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Nästa steg
            </button>
          )}
        </div>
      )}
    </footer>
  );
}
