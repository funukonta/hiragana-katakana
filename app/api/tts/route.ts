export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_VOICEVOX_API_BASE = "https://api.tts.quest/v3/voicevox/synthesis";
const DEFAULT_SPEAKER = "3";
const AUDIO_CACHE_HEADER = "public, s-maxage=86400, stale-while-revalidate=604800";

const AUDIO_URL_KEYS = [
  "mp3DownloadUrl",
  "wavDownloadUrl",
  "audioDownloadUrl",
  "audioFileUrl",
  "audioUrl",
  "downloadUrl",
  "url",
] as const;

type JsonObject = Record<string, unknown>;

function isJsonObject(value: unknown): value is JsonObject {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function sanitizeKana(input: string | null): string | null {
  const text = input?.normalize("NFKC").trim() ?? "";

  if (!text || text.length > 20) return null;

  // Keep this route narrow: KanaFlash only needs hiragana/katakana audio.
  if (!/^[ぁ-んァ-ンー]+$/.test(text)) return null;

  return text;
}

function findAudioUrl(payload: unknown): string | null {
  if (!isJsonObject(payload)) return null;

  for (const key of AUDIO_URL_KEYS) {
    const value = payload[key];

    if (typeof value === "string" && /^https?:\/\//.test(value)) {
      return value;
    }
  }

  return null;
}

function findStatusUrl(payload: unknown): string | null {
  if (!isJsonObject(payload)) return null;

  const value = payload.audioStatusUrl ?? payload.statusUrl;
  return typeof value === "string" && /^https?:\/\//.test(value) ? value : null;
}

function isAudioReady(payload: unknown): boolean {
  if (!isJsonObject(payload)) return false;

  return payload.isAudioReady === true || payload.status === "done" || payload.status === "ready";
}

function isAudioError(payload: unknown): boolean {
  if (!isJsonObject(payload)) return false;

  return payload.isAudioError === true || payload.status === "error" || payload.status === "failed";
}

async function delay(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`VOICEVOX metadata request failed with status ${response.status}`);
  }

  return response.json();
}

async function resolveVoicevoxAudioUrl(initialPayload: unknown): Promise<string | null> {
  const directAudioUrl = findAudioUrl(initialPayload);
  const statusUrl = findStatusUrl(initialPayload);

  if (!statusUrl) return directAudioUrl;

  for (let attempt = 0; attempt < 8; attempt += 1) {
    await delay(300 + attempt * 200);
    const statusPayload = await fetchJson(statusUrl);

    if (isAudioError(statusPayload)) {
      throw new Error("VOICEVOX audio generation failed");
    }

    const statusAudioUrl = findAudioUrl(statusPayload);

    if (isAudioReady(statusPayload)) {
      return statusAudioUrl ?? directAudioUrl;
    }

    if (statusAudioUrl && !directAudioUrl) {
      return statusAudioUrl;
    }
  }

  return directAudioUrl;
}

export async function GET(request: Request): Promise<Response> {
  if (process.env.KANAFLASH_TTS_PROVIDER === "web-speech") {
    return new Response(null, { status: 204 });
  }

  const requestUrl = new URL(request.url);
  const text = sanitizeKana(requestUrl.searchParams.get("text"));

  if (!text) {
    return Response.json({ error: "A short hiragana or katakana text parameter is required" }, { status: 400 });
  }

  const voicevoxApiBase = process.env.KANAFLASH_VOICEVOX_API_BASE ?? DEFAULT_VOICEVOX_API_BASE;
  const speaker = process.env.KANAFLASH_VOICEVOX_SPEAKER ?? DEFAULT_SPEAKER;
  const voicevoxUrl = new URL(voicevoxApiBase);
  voicevoxUrl.searchParams.set("text", text);
  voicevoxUrl.searchParams.set("speaker", speaker);

  try {
    const metadata = await fetchJson(voicevoxUrl.toString());
    const audioUrl = await resolveVoicevoxAudioUrl(metadata);

    if (!audioUrl) {
      return Response.json({ error: "VOICEVOX did not return an audio URL" }, { status: 502 });
    }

    const audioResponse = await fetch(audioUrl, { cache: "force-cache" });

    if (!audioResponse.ok || !audioResponse.body) {
      return Response.json({ error: "Unable to download VOICEVOX audio" }, { status: 502 });
    }

    const contentType = audioResponse.headers.get("content-type") ?? (audioUrl.includes(".wav") ? "audio/wav" : "audio/mpeg");

    return new Response(audioResponse.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": AUDIO_CACHE_HEADER,
      },
    });
  } catch (error) {
    console.error("Native Japanese TTS failed", error);
    return Response.json({ error: "Native Japanese TTS failed" }, { status: 502 });
  }
}
