# KanaFlash

KanaFlash is a Japanese kana flashcard app built with Next.js App Router, TypeScript, and Tailwind CSS. Learners can drill Hiragana and Katakana by row, reveal romaji answers, replay native Japanese kana audio, and review saved session history.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
npm run start
```

## Audio

KanaFlash now speaks the actual kana character instead of English/romaji text.

- Default: `/api/tts` proxies the public TTS.quest VOICEVOX endpoint for native Japanese voice audio.
- Fallback: browser Web Speech API with `ja-JP` and the best available Japanese voice.
- Self-host option: set `KANAFLASH_VOICEVOX_API_BASE` to your own VOICEVOX-compatible synthesis endpoint.
- Disable remote calls: set `KANAFLASH_TTS_PROVIDER=web-speech`.

## History storage

- Local development uses the PRD flat-file path: `data/history.txt`.
- `data/history.txt` is created automatically on first save and is gitignored.
- On Vercel, serverless functions cannot persist writes to the deployed filesystem. The app is configured to avoid read-only filesystem errors:
  - If `BLOB_READ_WRITE_TOKEN` is present, history is stored as `data/history.txt` in Vercel Blob.
  - If no Blob token is present, it falls back to `/tmp/kanaflash/history.txt`, which works but is ephemeral.

For durable Vercel history, connect a Vercel Blob store to the project and set `KANAFLASH_HISTORY_DRIVER=vercel-blob` if you want to force Blob storage.

## Environment variables

See `.env.example`.

- `HISTORY_CLEAR_PASSPHRASE` — optional override for the clear-history passphrase. Defaults to `epanganteng`.
- `BLOB_READ_WRITE_TOKEN` — provided by Vercel Blob when connected.
- `KANAFLASH_HISTORY_DRIVER=vercel-blob` — optional explicit Blob storage mode.
- `KANAFLASH_TTS_PROVIDER=web-speech` — optional remote TTS disable switch.
- `KANAFLASH_VOICEVOX_API_BASE` — optional VOICEVOX-compatible synthesis endpoint override.
- `KANAFLASH_VOICEVOX_SPEAKER` — optional speaker id for the VOICEVOX-compatible API. Defaults to `3`.

## Routes

- `/` — setup/configuration screen
- `/study` — flashcard session
- `/history` — session history and clear-history flow
- `/api/history` — JSON-lines history API
- `/api/tts` — native Japanese kana audio proxy
