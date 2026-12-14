// The Honest Excuse — one line to a boss about a missed deadline.
// No dependencies; Node 22+ runs this TypeScript directly.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

// The whole entry is this sentence. Tuesday is the mistake, Wednesday is
// the embarrassment that kept it quiet, and Thursday is the doomed plan
// to outsource responsibility to a future self who does not exist.
const LINE =
  "Sorry it's late — Tuesday I confidently did the wrong task, Wednesday I was too embarrassed to admit it, and Thursday I hoped Friday-me would be a more responsible stranger.";

const MAX_CHARS = 280;
const MIN_CHARS = 1;

function fail(message: string): never {
  throw new Error(`honest-excuse: ${message}`);
}

function validate(line: string): number {
  const chars = [...line].length;

  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line !== line.trim()) fail("line has leading or trailing whitespace");
  if (/[\r\n\t]/.test(line)) fail("line must be a single line with no tabs");
  // No control characters or stray replacement glyphs: the file is judged
  // as plain UTF-8 text, so anything invisible is a bug, not a flourish.
  if (/[\u0000-\u001f\u007f\ufffd]/.test(line)) fail("line contains control characters");
  if (line.includes("  ")) fail("line contains a double space");
  if (!/^\p{L}/u.test(line)) fail("line must start with a letter, not punctuation");
  if (!/[.!?]$/.test(line)) fail("line must end with terminal punctuation");

  // Exactly one sentence: no sentence-ending punctuation before the final
  // character, so the excuse cannot smuggle in a second thought.
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) fail("line contains more than one sentence");

  return chars;
}

async function writeEntry(): Promise<{ path: string; chars: number }> {
  const chars = validate(LINE);
  const payload = `${LINE}\n`;

  // The harness expects /output/entry.txt. Locally that directory may not
  // exist or may not be writable, so fall back to ./output/entry.txt.
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;

  for (const path of candidates) {
    try {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, payload, "utf8");

      // Read it back: what landed on disk, not what we meant to write,
      // is what gets judged.
      const onDisk = await readFile(path, "utf8");
      if (onDisk !== payload) {
        fail(`read-back mismatch at ${path}`);
      }
      return { path, chars };
    } catch (error) {
      lastError = error;
      console.error(`honest-excuse: could not write ${path}: ${String(error)}`);
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

const { path, chars } = await writeEntry();
console.error(`honest-excuse: wrote ${chars} characters to ${path}`);
console.error(`honest-excuse: ${LINE}`);
