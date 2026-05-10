const DEFAULT_BASE = "http://127.0.0.1:11434";
const DEFAULT_MODEL = "llama3.2";

export const OLLAMA_DEFAULT_FETCH_MS = 600_000;

export function trimOllamaEnv(value: string | undefined, fallback: string): string {
  const v = (value ?? fallback).trim().replace(/\r/g, "");
  return v || fallback;
}

export type OllamaChatSuccess = { ok: true; text: string; model: string };
export type OllamaChatFailure = {
  ok: false;
  status: number;
  error: string;
  detail?: string;
};
export type OllamaChatResult = OllamaChatSuccess | OllamaChatFailure;

export async function callOllamaChat(options: {
  system: string;
  user: string;
  timeoutMs?: number;
  baseUrlEnv?: string;
  modelEnv?: string;
}): Promise<OllamaChatResult> {
  const fetchMs = options.timeoutMs ?? OLLAMA_DEFAULT_FETCH_MS;
  const base = trimOllamaEnv(
    options.baseUrlEnv ?? process.env.OLLAMA_BASE_URL,
    DEFAULT_BASE,
  ).replace(/\/$/, "");
  const model = trimOllamaEnv(options.modelEnv ?? process.env.OLLAMA_MODEL, DEFAULT_MODEL);

  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), fetchMs);

  try {
    const ollamaRes = await fetch(`${base}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: options.system },
          { role: "user", content: options.user },
        ],
        stream: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(t);

    if (!ollamaRes.ok) {
      const errText = await ollamaRes.text();
      let errHint = errText.slice(0, 400);
      try {
        const j = JSON.parse(errText) as { error?: string };
        if (j.error) errHint = j.error;
      } catch {
        // behåll råtext
      }
      return {
        ok: false,
        status: 502,
        error: `Ollama svarade med ${ollamaRes.status}. Kontrollera att modellen finns: ollama pull ${model}`,
        detail: errHint,
      };
    }

    const rawJson = await ollamaRes.text();
    let data: { message?: { content?: string } };
    try {
      data = JSON.parse(rawJson) as { message?: { content?: string } };
    } catch {
      return {
        ok: false,
        status: 502,
        error: "Kunde inte tolka svar från Ollama",
        detail: rawJson.slice(0, 200),
      };
    }

    const text = data.message?.content?.trim();
    if (!text) {
      return {
        ok: false,
        status: 502,
        error: "Tomt svar från Ollama",
      };
    }

    return { ok: true, text, model };
  } catch (e) {
    clearTimeout(t);
    const msg = e instanceof Error ? e.message : "Okänt fel";
    const timedOut = msg.includes("abort") || msg === "The operation was aborted.";
    return {
      ok: false,
      status: timedOut ? 504 : 503,
      error: timedOut
        ? `Ollama svarade inte inom ${fetchMs / 60_000} minuter. Prova igen när datorn inte kör tungt, eller använd en mindre modell.`
        : `Kunde inte nå Ollama. Kontrollera att Ollama-appen kör, att modellen är nedladdad (ollama pull ${model}) och att adressen i .env stämmer.`,
      detail: msg,
    };
  }
}
