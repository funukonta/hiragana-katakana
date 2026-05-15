import { KANA_GROUPS, SCRIPT_OPTIONS, type KanaGroup, type ScriptType } from "./kana-data";
import { displayScriptName } from "./session-utils";

export type HistorySession = {
  sessionId: string;
  startedAt: string;
  endedAt: string;
  scripts: ScriptType[];
  groups: KanaGroup[];
  totalCards: number;
  score: number;
  skipped: number;
};

export function isHistorySession(value: unknown): value is HistorySession {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<HistorySession>;

  return (
    typeof candidate.sessionId === "string" &&
    typeof candidate.startedAt === "string" &&
    typeof candidate.endedAt === "string" &&
    Array.isArray(candidate.scripts) &&
    candidate.scripts.every((script) => SCRIPT_OPTIONS.includes(script as ScriptType)) &&
    Array.isArray(candidate.groups) &&
    candidate.groups.every((group) => KANA_GROUPS.includes(group as KanaGroup)) &&
    typeof candidate.totalCards === "number" &&
    typeof candidate.score === "number" &&
    typeof candidate.skipped === "number"
  );
}

export function sortSessionsNewestFirst(sessions: HistorySession[]): HistorySession[] {
  return [...sessions].sort(
    (left, right) => new Date(right.startedAt).getTime() - new Date(left.startedAt).getTime(),
  );
}

export function formatSessionDate(isoDate: string): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function formatScripts(scripts: readonly ScriptType[]): string {
  if (scripts.length === 2) return "Hiragana / Katakana";
  if (scripts.length === 1) return displayScriptName(scripts[0]);
  return "No scripts";
}

export function scorePercentage(score: number, totalCards: number): number {
  if (totalCards <= 0) return 0;
  return Math.round((score / totalCards) * 100);
}

export function formatDuration(startedAt: string, endedAt: string): string {
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();

  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return "Short session";

  const seconds = Math.max(1, Math.round((end - start) / 1000));
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;

  if (minutes === 0) return `${seconds}s`;
  if (remainder === 0) return `${minutes}m`;
  return `${minutes}m ${remainder}s`;
}
