"use client";

import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useState } from "react";

import { VarderingReportView } from "@/components/vardering/VarderingReportView";
import { VarderingStepFooter } from "@/components/vardering/VarderingStepFooter";
import { VarderingStepPick10 } from "@/components/vardering/VarderingStepPick10";
import { VarderingStepPick5 } from "@/components/vardering/VarderingStepPick5";
import { VarderingStepReflection } from "@/components/vardering/VarderingStepReflection";
import { VarderingStepTop3 } from "@/components/vardering/VarderingStepTop3";
import {
  compactValuesCatalog,
  CULTURE_TYPES,
  formatCultureSummaryForAi,
  parseStoredCultureTypeId,
  VALUES,
  VALUES_CATALOG_VERSION,
  type CultureTypeId,
  type ValueCategory,
} from "@/lib/varderingCatalog";
import { conflictProfileFingerprint } from "@/lib/varderingFingerprint";
import {
  mergeVarderingStorage,
  readVarderingStorage,
  type Top3DetailRow,
  type VarderingFlowStep,
  type VarderingStored,
} from "@/lib/varderingStorage";

type Step = VarderingFlowStep;

export default function Home() {
  const [step, setStep] = useState<Step>(1);
  const [reflection, setReflection] = useState("");
  const [selected10, setSelected10] = useState<string[]>([]);
  const [selected5, setSelected5] = useState<string[]>([]);
  const [top3, setTop3] = useState<string[]>([]);
  const [top3Details, setTop3Details] = useState<Top3DetailRow[]>([]);
  const [cultureTypeId, setCultureTypeId] = useState<CultureTypeId | null>(null);
  const [conflictAnalysisText, setConflictAnalysisText] = useState<string | null>(null);
  const [conflictAnalysisForProfileKey, setConflictAnalysisForProfileKey] =
    useState<string | null>(null);
  const [conflictAnalysisLoading, setConflictAnalysisLoading] = useState(false);
  const [conflictAnalysisError, setConflictAnalysisError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    mergeVarderingStorage({
      valuesCatalogVersion: VALUES_CATALOG_VERSION,
      valuesCatalog: compactValuesCatalog(),
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const parsed: VarderingStored = readVarderingStorage();

      if (Object.keys(parsed).length === 0) return;

      if (parsed.step) setStep(parsed.step);
      if (parsed.reflection) setReflection(parsed.reflection);
      if (parsed.selected10?.length === 10) {
        setSelected10(parsed.selected10);
      } else {
        setSelected10([]);
      }
      if (parsed.selected5?.length === 5) {
        setSelected5(parsed.selected5);
      } else {
        setSelected5([]);
      }
      const saved5 = parsed.selected5 ?? [];
      const saved3 = parsed.top3 ?? [];
      const validTop3 =
        saved3.length === 3 &&
        saved5.length === 5 &&
        saved3.every((v: string) => saved5.includes(v));
      if (validTop3) {
        setTop3(saved3);
        if (parsed.top3Details?.length === 3) setTop3Details(parsed.top3Details);
      } else {
        setTop3([]);
        setTop3Details([]);
      }
      setCultureTypeId(parseStoredCultureTypeId(parsed.cultureTypeId));

      if (validTop3) {
        const storedReflection =
          typeof parsed.reflection === "string" ? parsed.reflection : "";
        const profileKeyForStored = conflictProfileFingerprint(
          saved5 as string[],
          saved3 as string[],
          parseStoredCultureTypeId(parsed.cultureTypeId),
          storedReflection,
        );
        if (
          typeof parsed.conflictAnalysisText === "string" &&
          parsed.conflictAnalysisText.trim().length > 0 &&
          typeof parsed.conflictAnalysisForProfileKey === "string" &&
          parsed.conflictAnalysisForProfileKey === profileKeyForStored
        ) {
          setConflictAnalysisText(parsed.conflictAnalysisText);
          setConflictAnalysisForProfileKey(parsed.conflictAnalysisForProfileKey);
        }
      }
    } catch {
      // ignorera parsningsfel
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (selected5.length !== 5 || top3.length !== 3) return;
    const fp = conflictProfileFingerprint(selected5, top3, cultureTypeId, reflection);
    if (conflictAnalysisText && conflictAnalysisForProfileKey !== fp) {
      setConflictAnalysisText(null);
      setConflictAnalysisForProfileKey(null);
      setConflictAnalysisError(null);
      mergeVarderingStorage({
        conflictAnalysisText: null,
        conflictAnalysisForProfileKey: null,
      });
    }
  }, [
    selected5,
    top3,
    cultureTypeId,
    reflection,
    conflictAnalysisText,
    conflictAnalysisForProfileKey,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    mergeVarderingStorage({
      step,
      reflection,
      selected10,
      selected5,
      top3,
      top3Details,
      cultureTypeId,
      conflictAnalysisText,
      conflictAnalysisForProfileKey,
    });
  }, [
    step,
    reflection,
    selected10,
    selected5,
    top3,
    top3Details,
    cultureTypeId,
    conflictAnalysisText,
    conflictAnalysisForProfileKey,
  ]);

  const toggleValue = (
    value: string,
    list: string[],
    limit: number,
    setter: Dispatch<SetStateAction<string[]>>,
  ) => {
    setter((prev) => {
      if (prev.includes(value)) {
        return prev.filter((v) => v !== value);
      }
      if (prev.length >= limit) return prev;
      return [...prev, value];
    });
  };

  const canGoNext =
    (step === 1 && reflection.trim().length > 3) ||
    (step === 2 && selected10.length === 10) ||
    (step === 3 && selected5.length === 5) ||
    (step === 4 && top3.length === 3);

  const handleNext = () => {
    if (!canGoNext) return;
    if (step >= 5) return;
    if (step === 4) return;
    setStep((prev) => (prev + 1) as Step);
  };

  const handleShowReport = () => {
    if (top3.length !== 3) return;
    const selectedValues = VALUES.filter((v) => selected5.includes(v.name));
    const counts: Record<ValueCategory, number> = {
      "Relation & Tillit": 0,
      "Resultat & Prestation": 0,
      "Struktur & Stabilitet": 0,
      "Autonomi & Frihet": 0,
      "Utveckling & Innovation": 0,
      "Mening & Syfte": 0,
    };
    selectedValues.forEach((v) => {
      counts[v.category] = counts[v.category] + 1;
    });

    const sortedCategories = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const topCats = sortedCategories
      .filter(([, count]) => count > 0)
      .slice(0, 2)
      .map(([cat]) => cat as ValueCategory);

    const match =
      CULTURE_TYPES.find((ct) => ct.dominant.every((dom) => topCats.includes(dom))) ??
      CULTURE_TYPES.find((ct) => ct.dominant.some((dom) => topCats.includes(dom))) ??
      null;

    setCultureTypeId(match ? match.id : null);
    setStep(5);
  };

  const fetchConflictAnalysis = useCallback(async () => {
    if (selected5.length !== 5 || top3.length !== 3) return;
    setConflictAnalysisLoading(true);
    setConflictAnalysisError(null);

    const fp = conflictProfileFingerprint(selected5, top3, cultureTypeId, reflection);
    const cultureSummary = formatCultureSummaryForAi(cultureTypeId);

    const clientAbort = new AbortController();
    const clientT = setTimeout(() => clientAbort.abort(), 11 * 60 * 1000);
    try {
      const res = await fetch("/api/coach/conflicts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          top3,
          selected5,
          reflection,
          valuesCatalog: compactValuesCatalog(),
          cultureSummary,
        }),
        signal: clientAbort.signal,
      });
      const raw = await res.text();
      let data: { text?: string; error?: string; detail?: string };
      try {
        data = raw ? (JSON.parse(raw) as typeof data) : {};
      } catch {
        throw new Error(
          raw.slice(0, 120) ||
            "Ogiltigt svar från servern. Starta om dev-servern och försök igen.",
        );
      }
      if (!res.ok) {
        const detail = typeof data.detail === "string" ? data.detail.slice(0, 220) : "";
        const hint = detail ? ` ${detail}` : "";
        throw new Error((data.error ?? "Kunde inte generera analys") + hint);
      }
      if (data.text) {
        setConflictAnalysisText(data.text);
        setConflictAnalysisForProfileKey(fp);
      }
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        setConflictAnalysisError(
          "Begäran avbröts efter 11 minuter. Kontrollera att Ollama kör och att modellen är nedladdad.",
        );
      } else {
        setConflictAnalysisError(e instanceof Error ? e.message : "Något gick fel");
      }
    } finally {
      clearTimeout(clientT);
      setConflictAnalysisLoading(false);
    }
  }, [selected5, top3, cultureTypeId, reflection]);

  const handlePrev = () => {
    if (step === 1) return;
    setStep((prev) => (prev - 1) as Step);
  };

  const handleSelectTop3 = (value: string) => {
    setTop3((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (prev.length >= 3) return prev;
      return [...prev, value];
    });
    setTop3Details((prev) => {
      const hasValue = prev.some((d) => d.value === value);
      if (hasValue) return prev.filter((d) => d.value !== value);
      if (prev.length >= 3) return prev;
      return [...prev, { value, meaning: "", behavior: "", whenNotRespected: "" }];
    });
  };

  const updateDetail = (
    value: string,
    field: "meaning" | "behavior" | "whenNotRespected",
    text: string,
  ) => {
    setTop3Details((prev) =>
      prev.map((d) => (d.value === value ? { ...d, [field]: text } : d)),
    );
  };

  return (
    <main className="min-h-screen bg-slate-50 flex justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 sm:p-10 space-y-8">
        <header className="space-y-1 border-b border-slate-100 pb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
            Värderingskartläggning
          </h1>
          <p className="text-slate-500 text-sm sm:text-base">
            Steg {step} av 5 – ett enkelt flöde för att utforska dina värderingar.
          </p>
        </header>

        {step === 1 && (
          <VarderingStepReflection reflection={reflection} onReflectionChange={setReflection} />
        )}
        {step === 2 && (
          <VarderingStepPick10
            selected10={selected10}
            onToggle={(name) => toggleValue(name, selected10, 10, setSelected10)}
          />
        )}
        {step === 3 && (
          <VarderingStepPick5
            selected10={selected10}
            selected5={selected5}
            onToggle={(name) => toggleValue(name, selected5, 5, setSelected5)}
          />
        )}
        {step === 4 && (
          <VarderingStepTop3
            selected5={selected5}
            top3={top3}
            top3Details={top3Details}
            onSelectTop3={handleSelectTop3}
            onUpdateDetail={updateDetail}
          />
        )}

        <VarderingStepFooter
          step={step}
          onPrev={handlePrev}
          onNext={handleNext}
          onShowReport={handleShowReport}
          canGoNext={canGoNext}
          canShowReport={top3.length === 3}
        />

        {step === 5 && (
          <VarderingReportView
            top3={top3}
            selected5={selected5}
            cultureTypeId={cultureTypeId}
            conflictAnalysisLoading={conflictAnalysisLoading}
            conflictAnalysisError={conflictAnalysisError}
            conflictAnalysisText={conflictAnalysisText}
            conflictGenerateDisabled={
              conflictAnalysisLoading || selected5.length !== 5 || top3.length !== 3
            }
            onConflictGenerate={fetchConflictAnalysis}
          />
        )}
      </div>
    </main>
  );
}
