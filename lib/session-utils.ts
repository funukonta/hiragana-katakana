import {
  KANA_DATA,
  KANA_GROUPS,
  SCRIPT_OPTIONS,
  type KanaEntry,
  type KanaGroup,
  type ScriptType,
} from "./kana-data";

export type StudyConfig = {
  scripts: ScriptType[];
  groups: KanaGroup[];
  audioEnabled: boolean;
};

export function displayScriptName(script: ScriptType): string {
  return script === "hiragana" ? "Hiragana" : "Katakana";
}

export function toggleValue<T extends string>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

export function filterKanaByConfig(scripts: readonly ScriptType[], groups: readonly KanaGroup[]): KanaEntry[] {
  const scriptSet = new Set(scripts);
  const groupSet = new Set(groups);

  return KANA_DATA.filter((entry) => scriptSet.has(entry.script) && groupSet.has(entry.group));
}

export function countCardsForSelection(scripts: readonly ScriptType[], groups: readonly KanaGroup[]): number {
  return filterKanaByConfig(scripts, groups).length;
}

export function shuffleDeck<T>(items: readonly T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

export function generateSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function parseScriptsParam(value: string | null): ScriptType[] {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter((item): item is ScriptType => SCRIPT_OPTIONS.includes(item as ScriptType));
}

export function parseGroupsParam(value: string | null): KanaGroup[] {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is KanaGroup => KANA_GROUPS.includes(item as KanaGroup));
}

export function parseAudioParam(value: string | null): boolean {
  return value !== "0" && value !== "false";
}

export function buildStudyUrl(config: StudyConfig): string {
  const params = new URLSearchParams();
  params.set("scripts", config.scripts.join(","));
  params.set("groups", config.groups.join(","));
  params.set("audio", config.audioEnabled ? "1" : "0");
  params.set("sessionId", generateSessionId());
  params.set("startedAt", new Date().toISOString());

  return `/study?${params.toString()}`;
}

export function summarizeScripts(scripts: readonly ScriptType[]): string {
  if (scripts.length === 2) return "Hiragana + Katakana";
  if (scripts.length === 1) return displayScriptName(scripts[0]);
  return "No script selected";
}
