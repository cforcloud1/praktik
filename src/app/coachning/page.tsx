"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CoachningAiCoachSection } from "@/components/coachning/CoachningAiCoachSection";
import { CoachningBackLink } from "@/components/coachning/CoachningBackLink";
import { CoachningCompleteExport } from "@/components/coachning/CoachningCompleteExport";
import { CoachningConflictSection } from "@/components/coachning/CoachningConflictSection";
import { CoachningGoalSection } from "@/components/coachning/CoachningGoalSection";
import { CoachningIntroHeader } from "@/components/coachning/CoachningIntroHeader";
import { CoachningNoProfileCard } from "@/components/coachning/CoachningNoProfileCard";
import { CoachningPageChrome } from "@/components/coachning/CoachningPageChrome";
import { CoachningReflectionQuestions } from "@/components/coachning/CoachningReflectionQuestions";
import { CoachningStartingPoint } from "@/components/coachning/CoachningStartingPoint";
import { CoachningTeamAccordion } from "@/components/coachning/CoachningTeamAccordion";
import {
  downloadCoachingDocx,
  downloadCoachingPdf,
} from "@/lib/coachingExport";
import { parseCoachQuestions } from "@/lib/coachQuestions";
import {
  formatCultureSummaryForAi,
  parseStoredCultureTypeId,
} from "@/lib/varderingCatalog";
import { conflictProfileFingerprint } from "@/lib/varderingFingerprint";
import {
  mergeVarderingStorage,
  readVarderingStorage,
  type VarderingStored,
} from "@/lib/varderingStorage";

export default function CoachningPage() {
  const [ready, setReady] = useState(false);
  const [top3, setTop3] = useState<string[]>([]);
  const [selected5, setSelected5] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");
  const [coachingGoal, setCoachingGoal] = useState("");
  const [goalLinkedValues, setGoalLinkedValues] = useState<string[]>([]);
  const [coachOllamaLoading, setCoachOllamaLoading] = useState(false);
  const [coachOllamaError, setCoachOllamaError] = useState<string | null>(null);
  const [coachOllamaText, setCoachOllamaText] = useState<string | null>(null);
  const [coachOllamaAnswers, setCoachOllamaAnswers] = useState<string[]>([]);
  const [cultureTypeId, setCultureTypeId] = useState<string | null>(null);
  const [valuesCatalog, setValuesCatalog] = useState<
    { name: string; category: string; description: string }[]
  >([]);

  const [conflictAnalysisText, setConflictAnalysisText] = useState<string | null>(null);
  const [conflictAnalysisForProfileKey, setConflictAnalysisForProfileKey] =
    useState<string | null>(null);
  const [conflictAnalysisLoading, setConflictAnalysisLoading] = useState(false);
  const [conflictAnalysisError, setConflictAnalysisError] = useState<string | null>(null);
  const [coachingCompletedAt, setCoachingCompletedAt] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const aiQuestions = useMemo(
    () => (coachOllamaText ? parseCoachQuestions(coachOllamaText) : []),
    [coachOllamaText],
  );

  useEffect(() => {
    const p: VarderingStored = readVarderingStorage();
    const s5 = p.selected5;
    const t3 = p.top3;
    const sel5 =
      Array.isArray(s5) && s5.length === 5 && s5.every((x) => typeof x === "string")
        ? (s5 as string[])
        : [];
    const top =
      Array.isArray(t3) &&
      t3.length === 3 &&
      t3.every((x) => typeof x === "string") &&
      sel5.length === 5 &&
      (t3 as string[]).every((v) => sel5.includes(v))
        ? (t3 as string[])
        : [];

    setSelected5(sel5);
    setTop3(top);
    setReflection(typeof p.reflection === "string" ? p.reflection : "");
    setCoachingGoal(typeof p.coachingGoal === "string" ? p.coachingGoal : "");
    setCultureTypeId(parseStoredCultureTypeId(p.cultureTypeId));
    if (Array.isArray(p.valuesCatalog)) {
      setValuesCatalog(
        (p.valuesCatalog as unknown[]).filter(
          (x) =>
            x &&
            typeof x === "object" &&
            typeof (x as { name?: unknown }).name === "string" &&
            typeof (x as { category?: unknown }).category === "string" &&
            typeof (x as { description?: unknown }).description === "string",
        ) as { name: string; category: string; description: string }[],
      );
    }
    if (Array.isArray(p.goalLinkedValues)) {
      setGoalLinkedValues(
        (p.goalLinkedValues as unknown[]).filter((x) => typeof x === "string") as string[],
      );
    }
    if (typeof p.coachOllamaText === "string" && p.coachOllamaText.trim()) {
      setCoachOllamaText(p.coachOllamaText);
    }
    if (typeof p.coachingCompletedAt === "string" && p.coachingCompletedAt.trim()) {
      setCoachingCompletedAt(p.coachingCompletedAt);
    }
    if (Array.isArray(p.coachOllamaAnswers)) {
      const ans = (p.coachOllamaAnswers as unknown[]).filter((x) => typeof x === "string") as string[];
      setCoachOllamaAnswers(ans);
    }

    if (typeof p.conflictAnalysisText === "string" && p.conflictAnalysisText.trim()) {
      const fp =
        top.length === 3 && sel5.length === 5
          ? conflictProfileFingerprint(
              sel5,
              top,
              parseStoredCultureTypeId(p.cultureTypeId),
              typeof p.reflection === "string" ? p.reflection : "",
            )
          : null;
      if (
        fp &&
        typeof p.conflictAnalysisForProfileKey === "string" &&
        p.conflictAnalysisForProfileKey === fp
      ) {
        setConflictAnalysisText(p.conflictAnalysisText);
        setConflictAnalysisForProfileKey(p.conflictAnalysisForProfileKey);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    setGoalLinkedValues((prev) => prev.filter((v) => top3.includes(v)));
  }, [top3]);

  useEffect(() => {
    if (!ready) return;
    mergeVarderingStorage({
      coachingGoal,
      goalLinkedValues,
      coachOllamaText,
      coachOllamaAnswers,
      conflictAnalysisText,
      conflictAnalysisForProfileKey,
      ...(coachingCompletedAt ? { coachingCompletedAt } : {}),
    });
  }, [
    ready,
    coachingGoal,
    goalLinkedValues,
    coachOllamaText,
    coachOllamaAnswers,
    conflictAnalysisText,
    conflictAnalysisForProfileKey,
    coachingCompletedAt,
  ]);

  useEffect(() => {
    if (!ready) return;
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
    ready,
    selected5,
    top3,
    cultureTypeId,
    reflection,
    conflictAnalysisText,
    conflictAnalysisForProfileKey,
  ]);

  const fetchConflictAnalysis = useCallback(async () => {
    if (selected5.length !== 5 || top3.length !== 3) return;
    if (!valuesCatalog || valuesCatalog.length < 10) {
      setConflictAnalysisError(
        "Saknar värdekatalog i denna webbläsare. Gå till rapporten (/) och öppna steg 5 en gång, och prova sedan igen.",
      );
      return;
    }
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
          valuesCatalog,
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
          raw.slice(0, 120) || "Ogiltigt svar från servern. Starta om dev-servern och försök igen.",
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
  }, [selected5, top3, cultureTypeId, reflection, valuesCatalog]);

  useEffect(() => {
    if (!coachOllamaText) return;
    const qs = parseCoachQuestions(coachOllamaText);
    if (qs.length === 0) {
      setCoachOllamaAnswers((prev) => (prev.length >= 1 ? prev.slice(0, 1) : [""]));
      return;
    }
    setCoachOllamaAnswers((prev) => {
      if (prev.length === qs.length) return prev;
      return qs.map((_, i) => prev[i] ?? "");
    });
  }, [coachOllamaText]);

  const toggleGoalValueLink = (value: string) => {
    if (!top3.includes(value)) return;
    setGoalLinkedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const goalTextMentionsTopValue =
    top3.length > 0 &&
    coachingGoal.trim().length > 0 &&
    top3.some((v) => coachingGoal.toLowerCase().includes(v.toLowerCase()));
  const goalClearlyLinkedToValues =
    goalLinkedValues.length > 0 || goalTextMentionsTopValue;
  const showGoalAlignmentNudge =
    coachingGoal.trim().length > 12 && top3.length > 0 && !goalClearlyLinkedToValues;

  const buildExportPayload = useCallback(() => {
    return {
      exportedAtIso: new Date().toISOString(),
      reflection,
      selected5,
      top3,
      cultureTypeId,
      coachingGoal,
      goalLinkedValues,
      coachOllamaText,
      aiQuestions,
      coachOllamaAnswers,
      conflictAnalysisText,
      coachingCompletedAtIso: coachingCompletedAt,
    };
  }, [
    reflection,
    selected5,
    top3,
    cultureTypeId,
    coachingGoal,
    goalLinkedValues,
    coachOllamaText,
    aiQuestions,
    coachOllamaAnswers,
    conflictAnalysisText,
    coachingCompletedAt,
  ]);

  const handleMarkCoachingComplete = useCallback(() => {
    const iso = new Date().toISOString();
    setCoachingCompletedAt(iso);
    mergeVarderingStorage({ coachingCompletedAt: iso });
  }, []);

  const handleExportWord = useCallback(async () => {
    setExportError(null);
    try {
      await downloadCoachingDocx(buildExportPayload());
    } catch (e) {
      setExportError(e instanceof Error ? e.message : "Word-export misslyckades.");
    }
  }, [buildExportPayload]);

  const handleExportPdf = useCallback(() => {
    setExportError(null);
    try {
      downloadCoachingPdf(buildExportPayload());
    } catch (e) {
      setExportError(e instanceof Error ? e.message : "PDF-export misslyckades.");
    }
  }, [buildExportPayload]);

  const fetchOllamaCoaching = useCallback(async () => {
    if (top3.length === 0) return;
    setCoachOllamaLoading(true);
    setCoachOllamaError(null);
    setCoachOllamaText(null);
    setCoachOllamaAnswers([]);
    const clientAbort = new AbortController();
    const clientT = setTimeout(() => clientAbort.abort(), 11 * 60 * 1000);
    try {
      const res = await fetch("/api/coach/ollama", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          top3,
          selected5,
          reflection,
          coachingGoal,
        }),
        signal: clientAbort.signal,
      });
      const raw = await res.text();
      let data: { text?: string; error?: string; detail?: string };
      try {
        data = raw ? (JSON.parse(raw) as typeof data) : {};
      } catch {
        throw new Error(
          raw.slice(0, 120) || "Ogiltigt svar från servern. Starta om dev-servern och försök igen.",
        );
      }
      if (!res.ok) {
        const detail =
          typeof data.detail === "string" ? data.detail.slice(0, 220) : "";
        const hint = detail ? ` ${detail}` : "";
        throw new Error((data.error ?? "Kunde inte generera förslag") + hint);
      }
      if (data.text) setCoachOllamaText(data.text);
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        setCoachOllamaError(
          "Begäran avbröts efter 11 minuter. Kontrollera att Ollama kör och att modellen är nedladdad.",
        );
      } else {
        setCoachOllamaError(e instanceof Error ? e.message : "Något gick fel");
      }
    } finally {
      clearTimeout(clientT);
      setCoachOllamaLoading(false);
    }
  }, [top3, selected5, reflection, coachingGoal]);

  const hasProfile = top3.length === 3 && selected5.length === 5;

  return (
    <CoachningPageChrome>
      <CoachningBackLink />
      <CoachningIntroHeader />

      {!ready ? (
        <p className="text-sm text-slate-500">Laddar…</p>
      ) : !hasProfile ? (
        <CoachningNoProfileCard />
      ) : (
        <div className="space-y-6">
          <CoachningStartingPoint top3={top3} selected5={selected5} reflection={reflection} />
          <CoachningGoalSection
            top3={top3}
            coachingGoal={coachingGoal}
            onCoachingGoalChange={setCoachingGoal}
            goalLinkedValues={goalLinkedValues}
            onToggleGoalValue={toggleGoalValueLink}
            showGoalAlignmentNudge={showGoalAlignmentNudge}
            showGoalLinkedConfirmation={
              coachingGoal.trim().length > 12 && goalClearlyLinkedToValues
            }
          />
          <CoachningReflectionQuestions top3={top3} />
          <CoachningAiCoachSection
            coachOllamaLoading={coachOllamaLoading}
            coachOllamaError={coachOllamaError}
            coachOllamaText={coachOllamaText}
            aiQuestions={aiQuestions}
            coachOllamaAnswers={coachOllamaAnswers}
            onAnswerChange={(index, value) => {
              setCoachOllamaAnswers((prev) => {
                const next = [...prev];
                next[index] = value;
                return next;
              });
            }}
            onGenerate={() => void fetchOllamaCoaching()}
          />
          <CoachningConflictSection
            hasProfile={hasProfile}
            conflictAnalysisLoading={conflictAnalysisLoading}
            conflictAnalysisError={conflictAnalysisError}
            conflictAnalysisText={conflictAnalysisText}
            onConflictGenerate={fetchConflictAnalysis}
          />
          <CoachningCompleteExport
            coachingCompletedAt={coachingCompletedAt}
            exportError={exportError}
            onMarkComplete={handleMarkCoachingComplete}
            onExportWord={handleExportWord}
            onExportPdf={handleExportPdf}
          />
          <CoachningTeamAccordion />
        </div>
      )}
    </CoachningPageChrome>
  );
}
