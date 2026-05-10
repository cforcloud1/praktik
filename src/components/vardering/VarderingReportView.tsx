import Link from "next/link";

import { ConflictAnalysisPanel } from "@/components/ConflictAnalysisPanel";
import type { CultureTypeId } from "@/lib/varderingCatalog";

import { VarderingCultureDisplay } from "./VarderingCultureDisplay";

type VarderingReportViewProps = {
  top3: string[];
  selected5: string[];
  cultureTypeId: CultureTypeId | null;
  conflictAnalysisLoading: boolean;
  conflictAnalysisError: string | null;
  conflictAnalysisText: string | null;
  conflictGenerateDisabled: boolean;
  onConflictGenerate: () => void;
};

export function VarderingReportView({
  top3,
  selected5,
  cultureTypeId,
  conflictAnalysisLoading,
  conflictAnalysisError,
  conflictAnalysisText,
  conflictGenerateDisabled,
  onConflictGenerate,
}: VarderingReportViewProps) {
  return (
    <div className="space-y-6 text-sm">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 tracking-tight">Rapport på individnivå</h2>
        <p className="mt-1 text-slate-500 text-xs">
          Sammanfattning av din kartläggning. Profilen bygger på dina val i flödet.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
        <h3 className="text-base font-semibold text-slate-800">Individens prioriterade värderingar (nuläge)</h3>
        <p className="text-slate-600">Dina tre viktigaste värderingar just nu (rangordnade):</p>
        {top3.length > 0 ? (
          <ol className="list-decimal list-inside space-y-2 text-slate-800 font-medium">
            {top3.map((value, idx) => (
              <li key={`rpt-${idx}-${value}`}>{value}</li>
            ))}
          </ol>
        ) : (
          <p className="text-slate-600">Inga topp 3 registrerade.</p>
        )}
        <p className="text-slate-600">
          <span className="font-medium text-slate-700">Kärnvärden (dina 5):</span>{" "}
          {selected5.length > 0 ? selected5.join(", ") : "—"}
        </p>
        {cultureTypeId ? (
          <VarderingCultureDisplay cultureTypeId={cultureTypeId} />
        ) : (
          <p className="text-slate-600">
            Otillräckligt underlag för en tydlig kulturindikation utifrån dina val.
          </p>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <h3 className="text-base font-semibold text-slate-800">Historik om kartläggningen har gjorts tidigare</h3>
        <p className="text-slate-600 leading-relaxed">
          I denna version lagras bara ditt <strong>nuläge</strong> lokalt på din enhet — i den
          webbläsare du använder nu (ingen historik på server). Jämförelse mot tidigare resultat
          (förändringar i toppvärderingar, spridning m.m.) aktiveras i en senare version när historik
          kan lagras och visas säkert.
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
        <h3 className="text-base font-semibold text-slate-800">Cultural Fit om personen tillhör ett team</h3>
        <p className="text-slate-600">
          När du är kopplad till ett team kan din profil jämföras med teamets kultur. Nedan är ett
          exempel på hur ett Cultural Fit-resultat kan visas (demo).
        </p>
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <p className="text-slate-800">
            Cultural Fit Score: <span className="font-semibold">72 / 100</span>{" "}
            <span className="text-slate-500">(exempel – god match)</span>
          </p>
          <div className="grid gap-3 sm:grid-cols-2 text-slate-700">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Komponenter (exempel)
              </p>
              <ul className="mt-1 list-disc pl-5">
                <li>Alignment: 0,68</li>
                <li>Toppkategorier – överlapp: 0,67</li>
                <li>Dominansmatch: 1,0</li>
                <li>Tensionsindex: 0,60</li>
              </ul>
            </div>
            <p className="text-sm text-slate-600">
              I produktion beräknas detta mot teamets aggregerade värderingsprofil och kan användas
              som underlag för coachning.
            </p>
          </div>
        </div>
      </section>

      <ConflictAnalysisPanel
        leading={
          <>
            <h3 className="text-base font-semibold text-slate-800">Konflikter i värderingar?</h3>
            <p className="text-slate-600 leading-relaxed">
              Ta fram möjliga spänningar på{" "}
              <span className="font-medium text-slate-700">individnivå</span> utifrån dina valda värden
              (särskilt topp tre) och{" "}
              <span className="font-medium text-slate-700">hela värderegistret</span> som appen använder
              — plus vad som kan bli utmanande när du samarbetar med andra som lyfter andra värden.
              Svaret är ett utforskande underlag, inte en bedömning av dig som person. Lokalt krävs att{" "}
              <span className="font-medium text-slate-700">Ollama</span> körs (samma upplägg som på
              coachningssidan).
            </p>
          </>
        }
        onGenerate={onConflictGenerate}
        loading={conflictAnalysisLoading}
        disabled={conflictGenerateDisabled}
        generateLabel="Generera med AI (Ollama)"
        error={conflictAnalysisError}
        analysisText={conflictAnalysisText}
      >
        <details className="rounded-lg border border-slate-200 bg-white text-sm">
          <summary className="cursor-pointer list-none px-4 py-3 font-medium text-slate-800 flex items-center justify-between gap-2 [&::-webkit-details-marker]:hidden">
            <span>Om spänningar och stöd</span>
            <span className="text-slate-400 text-xs">▼</span>
          </summary>
          <div className="px-4 pb-4 pt-0 space-y-2 text-slate-600 border-t border-slate-100">
            <p>
              Spänningar kan uppstå när två värderingar är viktiga samtidigt men leder till olika
              beteenden i vardagen — till exempel tempo mot noggrannhet, eller frihet mot struktur.
            </p>
            <p>
              Använd gärna AI-förslaget tillsammans med chef, coach eller team som samtalsunderlag —
              inte som sanning om vem du är.
            </p>
          </div>
        </details>
      </ConflictAnalysisPanel>

      <section className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50/80 p-6 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Nästa steg</p>
        <h3 className="mt-1 text-base font-semibold text-slate-900">Coachning &amp; AI-coachning</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          På nästa sida formulerar du mål kopplade till dina värderingar, arbetar med reflektionsfrågor
          och kan aktivera{" "}
          <strong className="font-medium text-slate-800">AI-coachning</strong> lokalt via Ollama —
          allt kopplat till din profil och sparat i samma webbläsare.
        </p>
        <Link
          href="/coachning"
          className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 transition-colors"
        >
          Öppna coachning
        </Link>
      </section>

      <p className="text-xs text-slate-500 text-center pb-2">
        Dina svar och den här rapporten sparas lokalt på din enhet (samma webbläsare). Gå tillbaka med
        Tillbaka om du vill justera dina val. Coachning och AI-coachning når du via knappen ovan.
      </p>
    </div>
  );
}
