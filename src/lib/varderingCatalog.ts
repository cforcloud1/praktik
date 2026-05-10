export type ValueCategory =
  | "Relation & Tillit"
  | "Resultat & Prestation"
  | "Struktur & Stabilitet"
  | "Autonomi & Frihet"
  | "Utveckling & Innovation"
  | "Mening & Syfte";

export type ValueItem = {
  id: string;
  name: string;
  category: ValueCategory;
  description: string;
};

export type CultureTypeId =
  | "prestationskultur"
  | "relationskultur"
  | "innovationskultur"
  | "stabilitetskultur"
  | "resultat_entreprenoriell"
  | "syftesdriven_utveckling";

export type CultureType = {
  id: CultureTypeId;
  name: string;
  dominant: ValueCategory[];
  description: string;
  strengths: string[];
  risks: string[];
};

export const CULTURE_TYPES: CultureType[] = [
  {
    id: "prestationskultur",
    name: "Prestationskultur",
    dominant: ["Resultat & Prestation", "Struktur & Stabilitet"],
    description:
      "Fokus på leverans, tydliga mål och effektivitet. Högt tempo och stark leveransförväntan.",
    strengths: ["Hög produktivitet", "Klar riktning", "Ansvarstagande"],
    risks: ["Låg psykologisk trygghet", "Stress", "Korttidsperspektiv"],
  },
  {
    id: "relationskultur",
    name: "Relationskultur",
    dominant: ["Relation & Tillit", "Mening & Syfte"],
    description:
      "Fokus på omtanke, inkludering och syftesdrivenhet. Relationer och mening står i centrum.",
    strengths: ["Hög tillit", "Stark teamkänsla", "Lojalitet"],
    risks: ["Undvikande av konflikt", "Otydliga krav", "Lägre prestationsfokus"],
  },
  {
    id: "innovationskultur",
    name: "Innovationskultur",
    dominant: ["Utveckling & Innovation", "Autonomi & Frihet"],
    description:
      "Fokus på experimenterande, kreativ frihet och förändringsdriv. Nya idéer och lärande prioriteras.",
    strengths: ["Anpassningsförmåga", "Idérikedom", "Entreprenörsanda"],
    risks: ["Brist på struktur", "Splittrat fokus", "Implementeringsproblem"],
  },
  {
    id: "stabilitetskultur",
    name: "Stabilitetskultur",
    dominant: ["Struktur & Stabilitet", "Relation & Tillit"],
    description:
      "Fokus på förutsägbarhet, trygghet och tydliga roller. Stabilitet och ordning är centralt.",
    strengths: ["Stabil arbetsmiljö", "Låg konflikt", "Kontrollerade processer"],
    risks: ["Förändringsmotstånd", "Tröghet", "Innovationsbrist"],
  },
  {
    id: "resultat_entreprenoriell",
    name: "Resultat-entreprenöriell kultur",
    dominant: ["Resultat & Prestation", "Autonomi & Frihet"],
    description:
      "Fokus på hög prestation, självständighet och konkurrens. Snabb exekvering och individuellt driv.",
    strengths: ["Snabb exekvering", "Individuell drivkraft"],
    risks: ["Intern rivalitet", "Svag samhörighet", "Slitage"],
  },
  {
    id: "syftesdriven_utveckling",
    name: "Syftesdriven utvecklingskultur",
    dominant: ["Mening & Syfte", "Utveckling & Innovation"],
    description:
      "Fokus på vision, långsiktighet och värderingsstyrd förändring. Engagemang och hållbar utveckling.",
    strengths: ["Engagemang", "Hållbar utveckling"],
    risks: ["Idealism utan genomförande", "Brist på kortsiktig leveransdisciplin"],
  },
];

export const VALUE_CATEGORIES: ValueCategory[] = [
  "Relation & Tillit",
  "Resultat & Prestation",
  "Struktur & Stabilitet",
  "Autonomi & Frihet",
  "Utveckling & Innovation",
  "Mening & Syfte",
];

export const VALUES: ValueItem[] = [
  // 1. Relation & Tillit
  {
    id: "tillit",
    name: "Tillit",
    category: "Relation & Tillit",
    description: "Jag utgår från att andra vill väl.",
  },
  {
    id: "respekt",
    name: "Respekt",
    category: "Relation & Tillit",
    description: "Jag bemöter andra med värdighet.",
  },
  {
    id: "empati",
    name: "Empati",
    category: "Relation & Tillit",
    description: "Jag försöker förstå andras perspektiv.",
  },
  {
    id: "omtanke",
    name: "Omtanke",
    category: "Relation & Tillit",
    description: "Jag bryr mig om människors välmående.",
  },
  {
    id: "samarbete",
    name: "Samarbete",
    category: "Relation & Tillit",
    description: "Jag värdesätter gemensam framgång.",
  },
  {
    id: "oppenhet",
    name: "Öppenhet",
    category: "Relation & Tillit",
    description: "Jag delar tankar och känslor ärligt.",
  },
  {
    id: "transparens",
    name: "Transparens",
    category: "Relation & Tillit",
    description: "Jag är tydlig med intentioner.",
  },
  {
    id: "lojalitet",
    name: "Lojalitet",
    category: "Relation & Tillit",
    description: "Jag står bakom mitt team.",
  },
  {
    id: "inkludering",
    name: "Inkludering",
    category: "Relation & Tillit",
    description: "Alla ska känna sig välkomna.",
  },
  {
    id: "rattvisa",
    name: "Rättvisa",
    category: "Relation & Tillit",
    description: "Beslut ska vara opartiska.",
  },
  // 2. Resultat & Prestation
  {
    id: "resultatfokus",
    name: "Resultatfokus",
    category: "Resultat & Prestation",
    description: "Jag prioriterar leverans.",
  },
  {
    id: "effektivitet",
    name: "Effektivitet",
    category: "Resultat & Prestation",
    description: "Resurser används smart.",
  },
  {
    id: "kvalitet",
    name: "Kvalitet",
    category: "Resultat & Prestation",
    description: "Arbetet ska hålla hög standard.",
  },
  {
    id: "ansvar",
    name: "Ansvar",
    category: "Resultat & Prestation",
    description: "Jag äger mina åtaganden.",
  },
  {
    id: "prestationsdriv",
    name: "Prestationsdriv",
    category: "Resultat & Prestation",
    description: "Jag vill uppnå höga mål.",
  },
  {
    id: "beslutsamhet",
    name: "Beslutsamhet",
    category: "Resultat & Prestation",
    description: "Jag agerar hellre än tvekar.",
  },
  {
    id: "tydlighet",
    name: "Tydlighet",
    category: "Resultat & Prestation",
    description: "Förväntningar ska vara klara.",
  },
  {
    id: "disciplin",
    name: "Disciplin",
    category: "Resultat & Prestation",
    description: "Jag gör det som krävs.",
  },
  {
    id: "konkurrenskraft",
    name: "Konkurrenskraft",
    category: "Resultat & Prestation",
    description: "Vi ska vara bäst.",
  },
  {
    id: "palitlighet",
    name: "Pålitlighet",
    category: "Resultat & Prestation",
    description: "Jag håller vad jag lovar.",
  },
  // 3. Struktur & Stabilitet
  {
    id: "struktur",
    name: "Struktur",
    category: "Struktur & Stabilitet",
    description: "Tydliga ramar behövs.",
  },
  {
    id: "planering",
    name: "Planering",
    category: "Struktur & Stabilitet",
    description: "Förberedelse är viktigt.",
  },
  {
    id: "forutsagbarhet",
    name: "Förutsägbarhet",
    category: "Struktur & Stabilitet",
    description: "Stabilitet ger trygghet.",
  },
  {
    id: "sakerhet",
    name: "Säkerhet",
    category: "Struktur & Stabilitet",
    description: "Risker ska minimeras.",
  },
  {
    id: "konsekvens",
    name: "Konsekvens",
    category: "Struktur & Stabilitet",
    description: "Regler ska följas.",
  },
  {
    id: "ordning",
    name: "Ordning",
    category: "Struktur & Stabilitet",
    description: "Systematik före kaos.",
  },
  {
    id: "langsiktighet",
    name: "Långsiktighet",
    category: "Struktur & Stabilitet",
    description: "Tänk flera steg fram.",
  },
  {
    id: "stabilitet",
    name: "Stabilitet",
    category: "Struktur & Stabilitet",
    description: "Undvik onödiga förändringar.",
  },
  {
    id: "kontroll",
    name: "Kontroll",
    category: "Struktur & Stabilitet",
    description: "Ha överblick.",
  },
  {
    id: "ansvarsstruktur",
    name: "Ansvarsstruktur",
    category: "Struktur & Stabilitet",
    description: "Roller ska vara tydliga.",
  },
  // 4. Autonomi & Frihet
  {
    id: "frihet",
    name: "Frihet",
    category: "Autonomi & Frihet",
    description: "Jag vill ha handlingsutrymme.",
  },
  {
    id: "sjalvstandighet",
    name: "Självständighet",
    category: "Autonomi & Frihet",
    description: "Jag fattar egna beslut.",
  },
  {
    id: "flexibilitet",
    name: "Flexibilitet",
    category: "Autonomi & Frihet",
    description: "Anpassning är viktigt.",
  },
  {
    id: "mod",
    name: "Mod",
    category: "Autonomi & Frihet",
    description: "Jag vågar ta risker.",
  },
  {
    id: "integritet",
    name: "Integritet",
    category: "Autonomi & Frihet",
    description: "Jag står för mina principer.",
  },
  {
    id: "sjalvuttryck",
    name: "Självuttryck",
    category: "Autonomi & Frihet",
    description: "Jag får vara mig själv.",
  },
  {
    id: "oberoende",
    name: "Oberoende",
    category: "Autonomi & Frihet",
    description: "Minimalt beroende av andra.",
  },
  {
    id: "initiativ",
    name: "Initiativ",
    category: "Autonomi & Frihet",
    description: "Jag agerar utan att bli tillsagd.",
  },
  {
    id: "autenticitet",
    name: "Autenticitet",
    category: "Autonomi & Frihet",
    description: "Jag är genuin.",
  },
  {
    id: "handlingskraft",
    name: "Handlingskraft",
    category: "Autonomi & Frihet",
    description: "Jag driver framåt.",
  },
  // 5. Utveckling & Innovation
  {
    id: "larande",
    name: "Lärande",
    category: "Utveckling & Innovation",
    description: "Jag vill ständigt utvecklas.",
  },
  {
    id: "innovation",
    name: "Innovation",
    category: "Utveckling & Innovation",
    description: "Nya idéer är viktiga.",
  },
  {
    id: "kreativitet",
    name: "Kreativitet",
    category: "Utveckling & Innovation",
    description: "Jag tänker nytt.",
  },
  {
    id: "forandringsvilja",
    name: "Förändringsvilja",
    category: "Utveckling & Innovation",
    description: "Jag omfamnar förändring.",
  },
  {
    id: "nyfikenhet",
    name: "Nyfikenhet",
    category: "Utveckling & Innovation",
    description: "Jag utforskar.",
  },
  {
    id: "forbattring",
    name: "Förbättring",
    category: "Utveckling & Innovation",
    description: "Små steg framåt varje dag.",
  },
  {
    id: "vision",
    name: "Vision",
    category: "Utveckling & Innovation",
    description: "Jag tänker långsiktigt.",
  },
  {
    id: "tillvaxt",
    name: "Tillväxt",
    category: "Utveckling & Innovation",
    description: "Expansion är positivt.",
  },
  {
    id: "experimenterande",
    name: "Experimenterande",
    category: "Utveckling & Innovation",
    description: "Testa och justera.",
  },
  {
    id: "utmaning",
    name: "Utmaning",
    category: "Utveckling & Innovation",
    description: "Jag söker stretch.",
  },
  // 6. Mening & Syfte
  {
    id: "syfte",
    name: "Syfte",
    category: "Mening & Syfte",
    description: "Arbetet ska ha mening.",
  },
  {
    id: "samhallsansvar",
    name: "Samhällsansvar",
    category: "Mening & Syfte",
    description: "Vi bidrar till något större.",
  },
  {
    id: "hallbarhet",
    name: "Hållbarhet",
    category: "Mening & Syfte",
    description: "Långsiktig påverkan.",
  },
  {
    id: "etik",
    name: "Etik",
    category: "Mening & Syfte",
    description: "Beslut ska vara moraliskt försvarbara.",
  },
  {
    id: "tjanande_ledarskap",
    name: "Tjänande ledarskap",
    category: "Mening & Syfte",
    description: "Jag stöttar andra.",
  },
  {
    id: "paverkan",
    name: "Påverkan",
    category: "Mening & Syfte",
    description: "Jag vill göra skillnad.",
  },
  {
    id: "passion",
    name: "Passion",
    category: "Mening & Syfte",
    description: "Jag drivs av engagemang.",
  },
  {
    id: "engagemang",
    name: "Engagemang",
    category: "Mening & Syfte",
    description: "Jag investerar energi.",
  },
  {
    id: "autenticitet_mening",
    name: "Autenticitet",
    category: "Mening & Syfte",
    description: "Värdegrundsdriven handling.",
  },
  {
    id: "balans",
    name: "Balans",
    category: "Mening & Syfte",
    description: "Hållbart liv och arbete.",
  },
];

/** Version av den kompakta värdekatalog som sparas i localStorage (för API och coachning). */
export const VALUES_CATALOG_VERSION = 1 as const;

export type CompactValueEntry = {
  name: string;
  category: string;
  description: string;
};

export function compactValuesCatalog(): CompactValueEntry[] {
  return VALUES.map(({ name, category, description }) => ({
    name,
    category,
    description,
  }));
}

export function getCultureTypeById(
  id: CultureTypeId | null | undefined,
): CultureType | undefined {
  if (!id) return undefined;
  return CULTURE_TYPES.find((c) => c.id === id);
}

/** Kort text till LLM utifrån vald kulturtyp (eller id-sträng från lagring). */
export function formatCultureSummaryForAi(cultureTypeId: string | null): string {
  if (!cultureTypeId) {
    return "Ingen kulturtyp är beräknad i den här sessionen.";
  }
  const ct = CULTURE_TYPES.find((c) => c.id === cultureTypeId);
  if (!ct) {
    return `Kulturtyp-id från appen: ${cultureTypeId}`;
  }
  return `${ct.name}. ${ct.description} Dominanta kategorier i typen: ${ct.dominant.join(
    ", ",
  )}. Styrkor: ${ct.strengths.join("; ")}. Vanliga risker: ${ct.risks.join("; ")}.`;
}

/** Säkrar att lagrat id matchar kända kulturtyper innan UI använder det. */
export function parseStoredCultureTypeId(value: unknown): CultureTypeId | null {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string") return null;
  return CULTURE_TYPES.some((c) => c.id === value) ? (value as CultureTypeId) : null;
}
