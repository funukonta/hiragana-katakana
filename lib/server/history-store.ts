import { appendFile, mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const TMP_DATA_DIR = path.join("/tmp", "kanaflash");
const HISTORY_FILE_NAME = "history.txt";
const BLOB_HISTORY_PATH = "data/history.txt";

type BlobSdk = {
  list: (options: { prefix?: string; limit?: number }) => Promise<{ blobs: Array<{ pathname: string; url: string }> }>;
  put: (
    pathname: string,
    body: string,
    options: { access: "public"; allowOverwrite?: boolean; contentType?: string },
  ) => Promise<unknown>;
};

export function isMissingFileError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error && (error as NodeJS.ErrnoException).code === "ENOENT";
}

function shouldUseBlobStorage(): boolean {
  return process.env.KANAFLASH_HISTORY_DRIVER === "vercel-blob" || Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getFileStoragePath(): { dataDir: string; historyFile: string } {
  const dataDir = process.env.VERCEL ? TMP_DATA_DIR : LOCAL_DATA_DIR;
  return {
    dataDir,
    historyFile: path.join(dataDir, HISTORY_FILE_NAME),
  };
}

async function loadBlobSdk(): Promise<BlobSdk> {
  try {
    return (await import("@vercel/blob")) as BlobSdk;
  } catch (error) {
    throw new Error(
      "Vercel Blob storage is enabled, but @vercel/blob is not available. Run npm install or disable KANAFLASH_HISTORY_DRIVER.",
      { cause: error },
    );
  }
}

async function readBlobText(): Promise<string> {
  const { list } = await loadBlobSdk();
  const { blobs } = await list({ prefix: BLOB_HISTORY_PATH, limit: 10 });
  const historyBlob = blobs.find((blob) => blob.pathname === BLOB_HISTORY_PATH);

  if (!historyBlob) return "";

  const response = await fetch(historyBlob.url, { cache: "no-store" });

  if (response.status === 404) return "";
  if (!response.ok) {
    throw new Error(`Unable to read history blob (${response.status})`);
  }

  return response.text();
}

async function writeBlobText(content: string): Promise<void> {
  const { put } = await loadBlobSdk();
  await put(BLOB_HISTORY_PATH, content, {
    access: "public",
    allowOverwrite: true,
    contentType: "text/plain; charset=utf-8",
  });
}

export async function readHistoryText(): Promise<string> {
  if (shouldUseBlobStorage()) {
    return readBlobText();
  }

  const { historyFile } = getFileStoragePath();

  try {
    return await readFile(historyFile, "utf8");
  } catch (error) {
    if (isMissingFileError(error)) return "";
    throw error;
  }
}

export async function appendHistoryTextLine(line: string): Promise<void> {
  if (shouldUseBlobStorage()) {
    const existingContent = await readBlobText();
    await writeBlobText(`${existingContent}${line}\n`);
    return;
  }

  const { dataDir, historyFile } = getFileStoragePath();
  await mkdir(dataDir, { recursive: true });
  await appendFile(historyFile, `${line}\n`, "utf8");
}

export async function clearHistoryText(): Promise<void> {
  if (shouldUseBlobStorage()) {
    await writeBlobText("");
    return;
  }

  const { dataDir, historyFile } = getFileStoragePath();
  await mkdir(dataDir, { recursive: true });
  await writeFile(historyFile, "", "utf8");
}

export function getHistoryStorageDescription(): string {
  if (shouldUseBlobStorage()) return "Vercel Blob: data/history.txt";
  if (process.env.VERCEL) return "/tmp/kanaflash/history.txt (ephemeral Vercel fallback)";
  return "data/history.txt";
}
