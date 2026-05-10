import { NextResponse } from "next/server";
import { callOllamaChat, OLLAMA_DEFAULT_FETCH_MS } from "@/lib/ollamaChat";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const maxDuration = 600;

type Body = {
  top3?: unknown;
  selected5?: unknown;
  reflection?: unknown;
  coachingGoal?: unknown;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Ogiltig JSON" }, { status: 400 });
  }

  const { top3, selected5, reflection, coachingGoal } = body;
  if (
    !Array.isArray(top3) ||
    top3.length < 1 ||
    top3.length > 3 ||
    !top3.every((x) => typeof x === "string")
  ) {
    return NextResponse.json(
      { error: "top3 krävs (1–3 strängar)" },
      { status: 400 },
    );
  }

  const s5 =
    Array.isArray(selected5) && selected5.every((x) => typeof x === "string")
      ? (selected5 as string[])
      : [];
  const refl = typeof reflection === "string" ? reflection : "";
  const goal = typeof coachingGoal === "string" ? coachingGoal : "";

  const systemPrompt =
    "Du hjälper med reflektion utifrån värderingar. Svara alltid på svenska. Var kort och konkret.";

  const userPrompt = `Användarens tre viktigaste värderingar (i ordning): ${top3.join(", ")}.
${s5.length ? `Kärnvärden bland fem: ${s5.join(", ")}.` : ""}

Tidigare reflektion (från steg 1):
${refl.trim() || "(ingen text)"}

Mål eller utmaning användaren formulerat:
${goal.trim() || "(inget mål angivet)"}

Uppgift: Skriv exakt 5 reflekterande coachningsfrågor på svenska, numrerade 1–5. Frågorna ska vara förankrade i personens värderingar och nuvarande situation. Inga diagnoser — utforskande ton.`;

  const result = await callOllamaChat({
    system: systemPrompt,
    user: userPrompt,
    timeoutMs: OLLAMA_DEFAULT_FETCH_MS,
  });
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, detail: result.detail },
      { status: result.status },
    );
  }
  return NextResponse.json({ text: result.text });
}
