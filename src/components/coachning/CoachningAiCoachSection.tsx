type CoachningAiCoachSectionProps = {
  coachOllamaLoading: boolean;
  coachOllamaError: string | null;
  coachOllamaText: string | null;
  aiQuestions: string[];
  coachOllamaAnswers: string[];
  onAnswerChange: (index: number, value: string) => void;
  onGenerate: () => void;
};

export function CoachningAiCoachSection({
  coachOllamaLoading,
  coachOllamaError,
  coachOllamaText,
  aiQuestions,
  coachOllamaAnswers,
  onAnswerChange,
  onGenerate,
}: CoachningAiCoachSectionProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5 ring-1 ring-slate-900/[0.04]">
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Lokalt & konfidentiellt
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">AI-coachning</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Få förslag på{" "}
          <strong className="font-medium text-slate-800">reflekterande coachningsfrågor</strong> som utgår
          från din värderingsprofil och det du skrivit ovan. Bearbetning sker via{" "}
          <a
            href="https://ollama.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-800 font-medium underline decoration-slate-300 underline-offset-2 hover:decoration-slate-500"
          >
            Ollama
          </a>{" "}
          på <strong className="font-medium text-slate-800">din egen dator</strong> — inget skickas till en
          extern molntjänst för den här funktionen. Använd utdata som stöd i egen reflektion eller i samtal
          med coach eller ledare; det ersätter inte professionellt omdöme eller terapi.
        </p>
        <div className="rounded-lg border border-slate-100 bg-slate-50/90 px-4 py-3 text-xs text-slate-600 leading-relaxed">
          <span className="font-medium text-slate-700">Teknik: </span>
          Installera och starta Ollama, ladda en modell (t.ex.{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800 border border-slate-200">
            ollama pull llama3.2
          </code>
          ). Modell styrs med{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800 border border-slate-200">
            OLLAMA_MODEL
          </code>{" "}
          i{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800 border border-slate-200">
            .env
          </code>{" "}
          vid behov.
        </div>
        <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-slate-200 pl-3">
          Första körningen kan ta flera minuter medan modellen laddas. Låt sidan vara öppen och undvik att
          trigga knappen flera gånger.
        </p>
      </div>
      <button
        type="button"
        onClick={onGenerate}
        disabled={coachOllamaLoading}
        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-medium shadow-sm hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {coachOllamaLoading ? "Genererar coachningsfrågor…" : "Generera coachningsfrågor"}
      </button>
      {coachOllamaError && (
        <p className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3 whitespace-pre-wrap">
          {coachOllamaError}
        </p>
      )}
      {coachOllamaText && aiQuestions.length > 0 && (
        <div className="space-y-4 pt-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Coachningsfrågor — dina svar
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ta en fråga i taget och skriv kort hur du tänker kring den. Dina svar sparas i webbläsaren.
          </p>
          <ol className="space-y-5 list-none m-0 p-0">
            {aiQuestions.map((question, index) => (
              <li
                key={`ai-q-${index}-${question.slice(0, 24)}`}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
              >
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Fråga {index + 1}</p>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">{question}</p>
                <label className="mt-3 block text-xs font-medium text-slate-600">Ditt svar</label>
                <textarea
                  className="mt-1.5 w-full min-h-[88px] rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                  value={coachOllamaAnswers[index] ?? ""}
                  onChange={(e) => onAnswerChange(index, e.target.value)}
                  placeholder="Skriv fritt här…"
                />
              </li>
            ))}
          </ol>
        </div>
      )}
      {coachOllamaText && aiQuestions.length === 0 && (
        <div className="space-y-3 pt-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Förslag</p>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
            {coachOllamaText}
          </div>
          <p className="text-xs text-slate-500">
            Svaret kunde inte delas upp i separata frågor. Reflektera gärna i fältet nedan.
          </p>
          <label className="block text-xs font-medium text-slate-600">Dina reflektioner</label>
          <textarea
            className="w-full min-h-[120px] rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300"
            value={coachOllamaAnswers[0] ?? ""}
            onChange={(e) => onAnswerChange(0, e.target.value)}
            placeholder="Skriv dina tankar här…"
          />
        </div>
      )}
    </section>
  );
}
