import { VALUES_CATALOG_VERSION } from "@/lib/varderingCatalog";

export const VARDERING_STORAGE_KEY = "varderingskartlaggning_v1";

/** Stödda app-steg på startsidan */
export type VarderingFlowStep = 1 | 2 | 3 | 4 | 5;

/** Schemaversion för data i localStorage (kan höjas vid framtida migreringar). */
export const VARDERING_SCHEMA_VERSION = 1;

export type Top3DetailRow = {
  value: string;
  meaning: string;
  behavior: string;
  whenNotRespected: string;
};

/** Känd nyckelmängd för värderings-/coachningsdata som delas mellan `/` och `/coachning`. */
export type VarderingStored = {
  schemaVersion?: number;
  step?: VarderingFlowStep;
  reflection?: string;
  selected10?: string[];
  selected5?: string[];
  top3?: string[];
  top3Details?: Top3DetailRow[];
  cultureTypeId?: string | null;
  conflictAnalysisText?: string | null;
  conflictAnalysisForProfileKey?: string | null;
  /** Version som `valuesCatalog` följer (se `@/lib/varderingCatalog`). */
  valuesCatalogVersion?: typeof VALUES_CATALOG_VERSION | number;
  valuesCatalog?: Array<{ name: string; category: string; description: string }>;
  coachingGoal?: string;
  goalLinkedValues?: string[];
  coachOllamaText?: string | null;
  coachOllamaAnswers?: string[];
  coachingCompletedAt?: string | null;
};

export function readVarderingStorage(): VarderingStored {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(VARDERING_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as VarderingStored) : {};
  } catch {
    return {};
  }
}

/** Skriver ihop med befintlig data så fält från andra sidor (t.ex. coachning) inte försvinner. */
export function mergeVarderingStorage(patch: Partial<VarderingStored>): void {
  if (typeof window === "undefined") return;
  try {
    const next: VarderingStored = {
      ...readVarderingStorage(),
      ...patch,
      schemaVersion: VARDERING_SCHEMA_VERSION,
    };
    localStorage.setItem(VARDERING_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignorerar sparfel
  }
}
