import {
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from "docx";
import { jsPDF } from "jspdf";

export type CoachingExportPayload = {
  exportedAtIso: string;
  reflection: string;
  selected5: string[];
  top3: string[];
  cultureTypeId: string | null;
  coachingGoal: string;
  goalLinkedValues: string[];
  coachOllamaText: string | null;
  aiQuestions: string[];
  coachOllamaAnswers: string[];
  conflictAnalysisText: string | null;
  coachingCompletedAtIso: string | null;
};

function formatDateSv(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString("sv-SE", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function linesToParagraphs(text: string): Paragraph[] {
  const t = text.replace(/\r\n/g, "\n").trim();
  if (!t) {
    return [new Paragraph({ children: [new TextRun({ text: "—", italics: true })] })];
  }
  return t.split(/\n+/).map(
    (line) =>
      new Paragraph({
        children: [new TextRun({ text: line })],
        spacing: { after: 120 },
      }),
  );
}

function h2(text: string): Paragraph {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 120 },
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportFilenameStem(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `varderingscoachning_${y}-${m}-${day}`;
}

export async function buildCoachingDocx(payload: CoachingExportPayload): Promise<Blob> {
  const children: Paragraph[] = [
    new Paragraph({
      children: [
        new TextRun({ text: "Värderingscoachning — sammanfattning", bold: true }),
      ],
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Exporterad: ${formatDateSv(payload.exportedAtIso)}`,
          italics: true,
        }),
      ],
      spacing: { after: 200 },
    }),
  ];

  if (payload.coachingCompletedAtIso) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Coachning markerad klar: ${formatDateSv(payload.coachingCompletedAtIso)}`,
            italics: true,
          }),
        ],
        spacing: { after: 200 },
      }),
    );
  }

  children.push(h2("Din profil (från kartläggningen)"));
  children.push(...linesToParagraphs(`Topp tre: ${payload.top3.join(", ") || "—"}`));
  children.push(...linesToParagraphs(`Kärnfem: ${payload.selected5.join(", ") || "—"}`));
  children.push(
    ...linesToParagraphs(`Kulturtyp-id (appen): ${payload.cultureTypeId ?? "—"}`),
  );

  children.push(h2("Reflektion (steg 1)"));
  children.push(...linesToParagraphs(payload.reflection.trim() || "—"));

  children.push(h2("Coachningsmål"));
  children.push(...linesToParagraphs(payload.coachingGoal.trim() || "—"));
  children.push(
    ...linesToParagraphs(
      `Kopplade värden: ${
        payload.goalLinkedValues.length ? payload.goalLinkedValues.join(", ") : "—"
      }`,
    ),
  );

  children.push(h2("AI-coachning — frågor och dina svar"));
  if (payload.aiQuestions.length === 0 && !payload.coachOllamaText?.trim()) {
    children.push(...linesToParagraphs("Ingen AI-coachning genererad ännu."));
  } else if (payload.aiQuestions.length > 0) {
    payload.aiQuestions.forEach((q, i) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${i + 1}. ${q}`, bold: true }),
          ],
          spacing: { after: 80 },
        }),
      );
      children.push(...linesToParagraphs(payload.coachOllamaAnswers[i]?.trim() || "—"));
    });
  } else {
    children.push(...linesToParagraphs("Rå förslagstext från AI:"));
    children.push(...linesToParagraphs(payload.coachOllamaText!.trim()));
    children.push(...linesToParagraphs("Dina reflektioner:"));
    children.push(...linesToParagraphs(payload.coachOllamaAnswers[0]?.trim() || "—"));
  }

  children.push(h2("Konfliktanalys (AI, om tillgänglig)"));
  children.push(...linesToParagraphs(payload.conflictAnalysisText?.trim() || "—"));

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "OBS: Underlag för egen reflektion — ersätter inte professionellt omdöme.",
          italics: true,
        }),
      ],
      spacing: { before: 240 },
    }),
  );

  const doc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}

export async function downloadCoachingDocx(payload: CoachingExportPayload): Promise<void> {
  const blob = await buildCoachingDocx(payload);
  triggerBlobDownload(blob, `${exportFilenameStem()}.docx`);
}

/** Enkel textsida — WinAnsi i jsPDF täcker svenska tecken för normal text. */
export function downloadCoachingPdf(payload: CoachingExportPayload): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 48;
  const maxW = 515;
  let y = margin;

  const lineH = 13;
  const titleH = 16;

  const ensureSpace = (needed: number) => {
    const pageH = doc.internal.pageSize.getHeight();
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addBoldTitle = (t: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    const lines = doc.splitTextToSize(t, maxW);
    lines.forEach((line: string) => {
      ensureSpace(lineH + 4);
      doc.text(line, margin, y);
      y += lineH + 2;
    });
    y += 6;
  };

  const addSection = (title: string, body: string) => {
    addBoldTitle(title);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const text = body.trim() || "—";
    const lines = doc.splitTextToSize(text, maxW);
    lines.forEach((line: string) => {
      ensureSpace(lineH);
      doc.text(line, margin, y);
      y += lineH;
    });
    y += 14;
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Värderingscoachning — sammanfattning", margin, y);
  y += titleH + 6;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text(`Exporterad: ${formatDateSv(payload.exportedAtIso)}`, margin, y);
  y += lineH + 10;

  if (payload.coachingCompletedAtIso) {
    doc.text(
      `Coachning markerad klar: ${formatDateSv(payload.coachingCompletedAtIso)}`,
      margin,
      y,
    );
    y += lineH + 10;
  }

  addSection(
    "Din profil",
    `Topp tre: ${payload.top3.join(", ")}\nKärnfem: ${payload.selected5.join(", ")}\nKulturtyp-id: ${payload.cultureTypeId ?? "—"}`,
  );
  addSection("Reflektion (steg 1)", payload.reflection);
  addSection(
    "Coachningsmål och koppling",
    `${payload.coachingGoal || "—"}\nKopplade värden: ${payload.goalLinkedValues.join(", ") || "—"}`,
  );

  let qaBlock = "";
  if (payload.aiQuestions.length > 0) {
    qaBlock = payload.aiQuestions
      .map((q, i) => {
        const a = payload.coachOllamaAnswers[i]?.trim() || "—";
        return `${i + 1}. ${q}\nSvar: ${a}`;
      })
      .join("\n\n");
  } else if (payload.coachOllamaText?.trim()) {
    qaBlock = `Förslag från AI:\n${payload.coachOllamaText.trim()}\n\nDina reflektioner:\n${payload.coachOllamaAnswers[0]?.trim() || "—"}`;
  } else {
    qaBlock = "Ingen AI-coachning genererad ännu.";
  }
  addSection("AI-coachning — frågor och svar", qaBlock);

  addSection("Konfliktanalys (AI)", payload.conflictAnalysisText?.trim() || "—");

  ensureSpace(24);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  const foot = doc.splitTextToSize(
    "OBS: Underlag för egen reflektion — ersätter inte professionellt omdöme.",
    maxW,
  );
  foot.forEach((line: string) => {
    ensureSpace(lineH);
    doc.text(line, margin, y);
    y += lineH;
  });

  doc.save(`${exportFilenameStem()}.pdf`);
}
