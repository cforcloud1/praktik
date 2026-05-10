import { NextResponse } from "next/server";
import { callOllamaChat, OLLAMA_DEFAULT_FETCH_MS } from "@/lib/ollamaChat";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const maxDuration = 600;

type CatalogEntry = {
  name: string;
  category: string;
  description: string;
};

type Body = {
  top3?: unknown;
  selected5?: unknown;
  reflection?: unknown;
  valuesCatalog?: unknown;
  cultureSummary?: unknown;
};

function formatCatalog(entries: CatalogEntry[]): string {
  const byCat = new Map<string, CatalogEntry[]>();
  for (const e of entries) {
    const list = byCat.get(e.category) ?? [];
    list.push(e);
    byCat.set(e.category, list);
  }
  const lines: string[] = [];
  for (const [cat, items] of byCat) {
    lines.push(`### ${cat}`);
    for (const it of items) {
      lines.push(`- ${it.name}: ${it.description}`);
    }
  }
  return lines.join("\n");
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Ogiltig JSON" }, { status: 400 });
  }

  const { top3, selected5, reflection, valuesCatalog, cultureSummary } = body;

  if (
    !Array.isArray(top3) ||
    top3.length !== 3 ||
    !top3.every((x) => typeof x === "string")
  ) {
    return NextResponse.json({ error: "top3 krävs (exakt 3 strängar)" }, { status: 400 });
  }

  if (
    !Array.isArray(selected5) ||
    selected5.length !== 5 ||
    !selected5.every((x) => typeof x === "string")
  ) {
    return NextResponse.json({ error: "selected5 krävs (exakt 5 strängar)" }, { status: 400 });
  }

  if (!top3.every((v) => (selected5 as string[]).includes(v as string))) {
    return NextResponse.json(
      { error: "top3 måste vara delmängd av selected5" },
      { status: 400 },
    );
  }

  if (
    !Array.isArray(valuesCatalog) ||
    valuesCatalog.length < 10 ||
    !valuesCatalog.every(
      (x) =>
        x &&
        typeof x === "object" &&
        typeof (x as CatalogEntry).name === "string" &&
        typeof (x as CatalogEntry).category === "string" &&
        typeof (x as CatalogEntry).description === "string",
    )
  ) {
    return NextResponse.json(
      { error: "valuesCatalog krävs (alla värden i appen som { name, category, description })" },
      { status: 400 },
    );
  }

  const catalog = valuesCatalog as CatalogEntry[];
  const refl = typeof reflection === "string" ? reflection : "";
  const cult =
    typeof cultureSummary === "string" && cultureSummary.trim()
      ? cultureSummary.trim()
      : "(ingen kultur/sammanhang angivet)";

  const catalogBlock = formatCatalog(catalog);

  const systemPrompt = `Du är en reflekterande arbetslivs-/värderingscoach. Du gör inga diagnoser och uttalar dig inte om personens egenskaper som sanning — du föreslår möjliga spänningar och frågeställningar.
Svara alltid på svenska. Håll dig till värdena och beskrivningarna i användarens material.`;

  const userPrompt = `Nedan är HELA värdelisten i denna applikation (kategorier och korta beskrivningar). Använd den som enda källa till vilka värden som finns — hitta inte på nya värdenamn.

${catalogBlock}

---

Användarens kärnfem värden (ordning saknar betydelse här): ${selected5.join(", ")}.

Användarens topp tre (prioritetsordning 1→3): ${top3.map((v, i) => `${i + 1}. ${v}`).join(", ")}.

Indikation av kulturtyp från appen (ungefärlig koppling till kategorier, inte ett testresultat): ${cult}

Användarens egen reflektion från steg 1 (kan vara tom):
${refl.trim() || "(ingen text)"}

---

Uppgift — skriv tre avsnitt med EXAKT dessa rubrikerrader (versaler, på egen rad, sedan tom rad):

INDIVIDUELLT – MÖJLIGA SPÄNNINGAR

Beskriv 4–7 tänkbara inre spänningar INOM användarens val: särskilt mellan topp 3, men också mellan topp 3 och övriga i de fem. Koppla till konkreta beteenden och prioriteringar (t.ex. tempo, risk, relationer, struktur). Använd korta stycken eller punkter. Formulera som "kan upplevas som", "en typisk avvägning är" — inte som fakta om personen.

KATALOGEN SOM KONTEXT

Med hela listan i åtanke: vilka värden/kategorier som användaren INTE valt kan ändå bli relevanta i möten med andra eller i organisationens normer? 3–5 punkter. Undvik skuldton; det är utforskande.

TEAM OCH SAMVERKAN

4–7 punkter: var samarbete kan skapa friktion om kollegor (hypotetiskt) lyfter andra värden ur samma lista — koppla till möten, beslut, feedback och tempo. Avsluta gärna varje punkt med en öppen reflektionsfråga.

Totalt rimlig längd: ungefär en halv till en sida text. Inga emojis. Använd inte markdown-symboler som # eller **.`;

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
