/** Delar upp modellens svar i enskilda frågor (numrerade listor eller punktlistor). */
export function parseCoachQuestions(text: string): string[] {
  const normalized = text.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const lines = normalized
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const numbered: string[] = [];
  const numRe = /^(\d+)[\.\)]\s*(.+)$/;
  for (const line of lines) {
    const m = line.match(numRe);
    if (m) numbered.push(m[2].trim());
  }
  if (numbered.length >= 2) return numbered;

  const bullets: string[] = [];
  const bulletRe = /^[·\-\*•]\s*(.+)$/;
  for (const line of lines) {
    const m = line.match(bulletRe);
    if (m) bullets.push(m[1].trim());
  }
  if (bullets.length >= 2) return bullets;

  return [normalized];
}
