import { NextResponse } from "next/server";
import { isHistorySession, sortSessionsNewestFirst, type HistorySession } from "@/lib/history-utils";
import { appendHistoryTextLine, clearHistoryText, readHistoryText } from "@/lib/server/history-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CLEAR_HISTORY_PASSPHRASE = process.env.HISTORY_CLEAR_PASSPHRASE ?? "epanganteng";

function parseHistoryFile(fileContent: string): HistorySession[] {
  return fileContent
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap((line) => {
      try {
        const parsed = JSON.parse(line);
        return isHistorySession(parsed) ? [parsed] : [];
      } catch {
        return [];
      }
    });
}

export async function GET(): Promise<NextResponse<HistorySession[] | { error: string }>> {
  try {
    const fileContent = await readHistoryText();
    return NextResponse.json(sortSessionsNewestFirst(parseHistoryFile(fileContent)));
  } catch (error) {
    console.error("Unable to read history", error);
    return NextResponse.json({ error: "Unable to read history" }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<NextResponse<{ ok: boolean } | { error: string }>> {
  const payload = await request.json().catch(() => null);

  if (!isHistorySession(payload)) {
    return NextResponse.json({ error: "Invalid session payload" }, { status: 400 });
  }

  const historyLine = JSON.stringify({
    ...payload,
    totalCards: Math.max(0, Math.round(payload.totalCards)),
    score: Math.max(0, Math.round(payload.score)),
    skipped: Math.max(0, Math.round(payload.skipped)),
  });

  try {
    await appendHistoryTextLine(historyLine);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Unable to save history", error);
    return NextResponse.json({ error: "Unable to save history" }, { status: 500 });
  }
}

export async function DELETE(request: Request): Promise<NextResponse<{ ok: boolean } | { error: string }>> {
  const payload = await request.json().catch(() => ({}));

  if (!payload || typeof payload !== "object" || (payload as { passphrase?: string }).passphrase !== CLEAR_HISTORY_PASSPHRASE) {
    return NextResponse.json({ error: "Incorrect passphrase" }, { status: 403 });
  }

  try {
    await clearHistoryText();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Unable to clear history", error);
    return NextResponse.json({ error: "Unable to clear history" }, { status: 500 });
  }
}
