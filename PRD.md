# Product Requirements Document
## Hiragana & Katakana Flashcard Web App

---

### 1. Project Overview

**Product Name:** KanaFlash  
**Stack:** Next.js (App Router), TypeScript, Tailwind CSS  
**Data Storage:** Local `.txt` file (append-only log, JSON lines format) as a simple flat-file database for session history  
**Target User:** Japanese language learners who want to drill kana recognition  

---

### 2. Goals

- Help users memorize Hiragana and Katakana through an interactive flashcard loop
- Allow focused group-by-group practice instead of overwhelming all characters at once
- Reinforce correct pronunciation through audio on every card
- Record session history persistently without requiring a database server

---

### 3. App Pages & Routes

| Route | Description |
|---|---|
| `/` | Setup/configuration screen |
| `/study` | Flashcard study session |
| `/history` | Session history log (with flush/reset option) |

---

### 4. Feature Requirements

---

#### 4.1 Setup Screen (`/`)

**Purpose:** Let the user configure a study session before starting.

**UI Elements:**

1. **Script Type Selection (Checkbox group)**
   - `[ ] Hiragana`
   - `[ ] Katakana`
   - At least one must be checked to proceed (validate before start)

2. **Character Group Selection (Multi-select checkboxes or toggle buttons)**
   - Each group is labeled by its romanized vowel row:
     - `[ ] A-row` → a, i, u, e, o
     - `[ ] KA-row` → ka, ki, ku, ke, ko
     - `[ ] SA-row` → sa, shi, su, se, so
     - `[ ] TA-row` → ta, chi, tsu, te, to
     - `[ ] NA-row` → na, ni, nu, ne, no
     - `[ ] HA-row` → ha, hi, fu, he, ho
     - `[ ] MA-row` → ma, mi, mu, me, mo
     - `[ ] YA-row` → ya, yu, yo
     - `[ ] RA-row` → ra, ri, ru, re, ro
     - `[ ] WA-row` → wa, wo, n
   - At least one group must be selected

3. **Start Button**
   - Disabled if validation fails
   - On click: shuffle selected characters, navigate to `/study` with session config passed via query params or context/state

4. **View History Button**
   - A secondary button/link to navigate to `/history`
   - Always visible regardless of validation state

**Validation Rules:**
- At least 1 script type checked
- At least 1 group checked

---

#### 4.2 Study / Flashcard Screen (`/study`)

**Purpose:** Core study loop — show a kana character, let user reveal or skip.

**Session State (in-memory, managed via React state or Zustand):**
```ts
{
  cards: Card[],         // shuffled deck for this session
  currentIndex: number,
  revealed: boolean,
  score: number,         // count of "Got it" (revealed and confirmed)
  skipped: number,
  sessionId: string,     // UUID generated at session start
  startedAt: string,     // ISO timestamp
}
```

**Card Data Structure:**
```ts
type Card = {
  kana: string;          // e.g., "あ" or "ア"
  romaji: string;        // e.g., "a"
  script: "hiragana" | "katakana";
  group: string;         // e.g., "A-row"
}
```

**UI Layout:**

1. **Header bar**
   - Score display: `Score: {score} / {total}`
   - Progress indicator: Card `{currentIndex + 1}` of `{total}`
   - A "Quit" button → return to setup screen, auto-save session history

2. **Flashcard (center)**
   - Large display of the kana character (e.g., `あ`)
   - Below it (hidden until revealed): the romaji transliteration (e.g., `a`)
   - A subtle label showing script type + group (e.g., `Hiragana • A-row`)
   - A 🔊 replay button on the card to manually trigger audio at any time
   - **Auto-play audio** when a new card is shown (plays the romaji pronunciation)

3. **Action Buttons (shown before reveal):**
   - `Reveal` — shows the romaji answer
   - `Skip` — moves to next card, does NOT increment score, logs as skipped

4. **Action Buttons (shown after reveal):**
   - `Got it ✓` — increments score, moves to next card
   - `Skip` — moves to next card without incrementing score

5. **End of Deck:**
   - Show a summary screen: final score, total cards, skipped count
   - Save session to history (`.txt` flat file via API route)
   - Buttons: `Study Again` (same config) | `New Session` (back to setup) | `View History`

---

#### 4.3 History Screen (`/history`)

**Purpose:** View past sessions from the flat-file log.

**Display:**
- List of sessions sorted newest first
- Each entry shows:
  - Date & time
  - Script(s) studied (Hiragana / Katakana / Both)
  - Groups studied
  - Score: `{score} / {total}` with percentage
  - Skipped count
- Empty state if no history exists

**Flush/Reset History:**
- A "Clear History" button at the top of the history list
- On click: shows a confirmation dialog with a passphrase input field
- The passphrase required is: `epanganteng`
- Dialog text: "Enter passphrase to confirm deletion of all session history. This cannot be undone."
- On correct passphrase: clears all history by overwriting `history.txt` with an empty file, then refreshes the list to show empty state
- On incorrect passphrase: show error message "Incorrect passphrase" and do not delete
- If user cancels or closes the dialog, no action is taken

**Navigation:**
- A "Back to Setup" button to return to `/`

---

### 5. Data Layer — Flat File Database

**File location:** `/data/history.txt`  
**Format:** JSON Lines (one JSON object per line)

**Schema per line:**
```json
{
  "sessionId": "uuid-v4",
  "startedAt": "2026-05-15T10:30:00.000Z",
  "endedAt": "2026-05-15T10:45:00.000Z",
  "scripts": ["hiragana", "katakana"],
  "groups": ["A-row", "KA-row"],
  "totalCards": 20,
  "score": 15,
  "skipped": 5
}
```

**API Routes (Next.js Route Handlers):**

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/history` | Append a new session entry to `history.txt` |
| `GET` | `/api/history` | Read and return all sessions as JSON array |
| `DELETE` | `/api/history` | Flush/reset all history by overwriting `history.txt` with empty content |

**File operations:**
- `POST`: use `fs.appendFile` to append a new JSON line + newline character
- `GET`: use `fs.readFile`, split by `\n`, filter empty lines, parse each line as JSON

> **Note to AI Agent:** The `/data` directory should be created at the project root if it doesn't exist. Use Node.js `fs` module inside Route Handlers (server-side only). Never expose raw file access to the client.

---

### 6. Kana Data

Store the full kana dataset as a static TypeScript constant in `/lib/kana-data.ts`.

**Structure:**
```ts
export type KanaEntry = {
  kana: string;
  romaji: string;
  script: "hiragana" | "katakana";
  group: string;
};

export const KANA_DATA: KanaEntry[] = [
  // Hiragana A-row
  { kana: "あ", romaji: "a", script: "hiragana", group: "A-row" },
  { kana: "い", romaji: "i", script: "hiragana", group: "A-row" },
  { kana: "う", romaji: "u", script: "hiragana", group: "A-row" },
  { kana: "え", romaji: "e", script: "hiragana", group: "A-row" },
  { kana: "お", romaji: "o", script: "hiragana", group: "A-row" },
  // Hiragana KA-row
  { kana: "か", romaji: "ka", script: "hiragana", group: "KA-row" },
  { kana: "き", romaji: "ki", script: "hiragana", group: "KA-row" },
  { kana: "く", romaji: "ku", script: "hiragana", group: "KA-row" },
  { kana: "け", romaji: "ke", script: "hiragana", group: "KA-row" },
  { kana: "こ", romaji: "ko", script: "hiragana", group: "KA-row" },
  // ... (continue all rows for hiragana and katakana)
  // Katakana A-row
  { kana: "ア", romaji: "a", script: "katakana", group: "A-row" },
  // ... etc
];
```

AI Agent should populate ALL 10 groups × 2 scripts (≈ 96 entries total).

---

### 7. Component Structure

```
/app
  /page.tsx              → Setup screen
  /study/page.tsx        → Study session screen
  /history/page.tsx      → History screen
  /api/history/route.ts  → GET + POST handler

/components
  /setup
    ScriptSelector.tsx   → Hiragana/Katakana checkboxes
    GroupSelector.tsx    → Row group checkboxes
    StartButton.tsx      → Validates and starts session
  /study
    Flashcard.tsx        → The kana card with reveal animation
    ActionButtons.tsx    → Reveal / Skip / Got it buttons
    ScoreBar.tsx         → Score + progress display
    SessionSummary.tsx   → End-of-deck summary
  /history
    HistoryList.tsx      → Renders all sessions
    HistoryEntry.tsx     → Single session card

/lib
  kana-data.ts           → Static kana dataset
  session-utils.ts       → Shuffle, filter by selection, generate sessionId
  history-utils.ts       → Client helpers for formatting history data

/data
  history.txt            → Flat-file session log (auto-created on first write)
```

---

### 7.5 Audio — Web Speech API

**No external dependency required.** Use the browser-native `window.speechSynthesis` API.

**Implementation — `/lib/audio.ts`:**
```ts
export const speakRomaji = (romaji: string): void => {
  if (typeof window === "undefined") return; // SSR guard
  const utterance = new SpeechSynthesisUtterance(romaji);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;   // slightly slower for learning
  utterance.pitch = 1.0;
  window.speechSynthesis.cancel(); // cancel any in-progress speech
  window.speechSynthesis.speak(utterance);
};
```

> **Why romaji, not kana?** Browser TTS support for Japanese (`ja-JP`) varies by OS and voice availability. Speaking the romaji string (e.g., `"ka"`) via the default voice is universally reliable across platforms without requiring a Japanese voice pack.

**Trigger points:**
1. **Card mount / new card shown** → auto-call `speakRomaji(card.romaji)` via `useEffect`
2. **🔊 replay button** → call `speakRomaji(card.romaji)` on click
3. **On reveal** → call `speakRomaji(card.romaji)` again so user hears it alongside seeing the answer

**Setup Screen — Audio Toggle:**
- Add a `[ ] Enable audio` checkbox (default: checked) to the setup screen
- Pass the preference into session state
- If disabled, suppress all `speakRomaji` calls

**Component updates:**
- `Flashcard.tsx` — add `useEffect` for auto-play on card change, add 🔊 button
- `ActionButtons.tsx` — trigger audio on reveal button click
- `ScriptSelector.tsx` or a new `AudioToggle.tsx` — checkbox on setup screen

**SSR safety:**
```ts
// Always guard before calling speechSynthesis
if (typeof window !== "undefined" && window.speechSynthesis) {
  speakRomaji(card.romaji);
}
```



- **Aesthetic:** Clean Japanese-inspired minimalism. Large kana characters as the hero element.
- **Font:** Use a system CJK font stack for kana display (`"Noto Sans JP", "Hiragino Sans", sans-serif`). Use a geometric sans for UI labels.
- **Card animation:** Flip or fade animation on reveal.
- **Color palette:** Off-white background, dark ink tones, a single accent color (e.g., vermillion/red `#E84B3A` for Japanese feel).
- **Responsive:** Mobile-first. Study screen should work well in portrait phone orientation.

---

### 9. Non-Functional Requirements

- No external database required — file system only
- No authentication required
- App should work with `npm run dev` locally
- History file path should use `path.join(process.cwd(), 'data', 'history.txt')`
- Handle the case where `history.txt` does not yet exist (return empty array on GET, create file on first POST)

---

### 10. Out of Scope (v1)

- Dakuten/handakuten characters (が, ば, ぱ, etc.)
- Combination characters (きゃ, しゅ, etc.)
- User accounts or cloud sync
- Spaced repetition algorithm
- Dark mode toggle

---

### 11. Success Criteria

- [ ] User can select script type(s) and at least one character group
- [ ] Flashcard displays kana, hides romaji until revealed
- [ ] Reveal and Skip buttons work correctly
- [ ] Score increments only on "Got it"
- [ ] Audio auto-plays on each new card (when enabled)
- [ ] 🔊 replay button manually re-triggers audio
- [ ] Audio can be disabled from the setup screen
- [ ] Session is saved to `history.txt` on completion or quit
- [ ] History page renders all past sessions from file
- [ ] App runs with zero config via `npm run dev`
