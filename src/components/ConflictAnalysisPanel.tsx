import type { ReactNode } from "react";

type ConflictAnalysisPanelProps = {
  leading: ReactNode;
  onGenerate: () => void;
  loading: boolean;
  disabled?: boolean;
  generateLabel: string;
  generatingLabel?: string;
  error: string | null;
  analysisText: string | null;
  /** Matchar befintliga marginer/knappar per sida utan ändrad look */
  variant?: "home" | "coach";
  sectionClassName?: string;
  generateButtonClassName?: string;
  footerHint?: ReactNode;
  children?: ReactNode;
};

export function ConflictAnalysisPanel({
  leading,
  onGenerate,
  loading,
  disabled,
  generateLabel,
  generatingLabel = "Genererar …",
  error,
  analysisText,
  variant = "home",
  sectionClassName,
  generateButtonClassName,
  footerHint,
  children,
}: ConflictAnalysisPanelProps) {
  const defaultSection =
    variant === "coach"
      ? "rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-5 sm:p-7 space-y-4"
      : "rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-5 space-y-3";
  const defaultButton =
    variant === "coach"
      ? "inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 disabled:opacity-45 disabled:pointer-events-none transition-colors"
      : "inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 disabled:opacity-45 disabled:pointer-events-none transition-colors";

  const errorClassName =
    variant === "coach"
      ? "text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3 whitespace-pre-wrap"
      : "text-sm text-red-700 rounded-lg border border-red-200 bg-red-50 px-3 py-2";

  const analysisCardClassName =
    variant === "coach"
      ? "rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2 shadow-sm"
      : "rounded-lg border border-slate-200 bg-white p-4 space-y-2";

  const leadingWrap =
    variant === "home" ? <div className="space-y-3">{leading}</div> : <>{leading}</>;

  return (
    <section className={sectionClassName ?? defaultSection}>
      {leadingWrap}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void onGenerate()}
          disabled={disabled || loading}
          className={generateButtonClassName ?? defaultButton}
        >
          {loading ? generatingLabel : generateLabel}
        </button>
      </div>
      {error ? <p className={errorClassName}>{error}</p> : null}
      {analysisText ? (
        <div className={analysisCardClassName}>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Förslag från AI
          </p>
          <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
            {analysisText}
          </div>
        </div>
      ) : null}
      {children}
      {footerHint ?? null}
    </section>
  );
}
