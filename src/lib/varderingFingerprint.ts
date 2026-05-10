/** Stabil nyckel för att avgöra om sparad konfliktanalys fortfarande matchar profilen. */
export function conflictProfileFingerprint(
  selected5: string[],
  top3: string[],
  cultureTypeId: string | null,
  reflectionSnippet: string,
): string {
  return JSON.stringify({
    s5: [...selected5].sort(),
    t3: [...top3],
    c: cultureTypeId ?? "",
    r: reflectionSnippet.trim().slice(0, 500),
  });
}
