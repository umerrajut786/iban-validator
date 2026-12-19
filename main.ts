// Fastest Bulk IBAN Checksum Validator: one answer line per input line.
//
// The whole file is scanned once as bytes. Spaces are dropped and a-z is
// upper-cased on the fly, so no per-line string is built unless it can
// still be valid; only its first 34 cleaned characters are kept, which
// is all the length, pattern and mod-97 checks can ever need.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = readdirSync(inputDir).find((f) => f.endsWith('.in'));
const data = readFileSync(join(inputDir, name));

// A line longer than 34 cleaned characters can only be INVALID, so
// scanning continues to its LF for the country code alone; keeping
// more of it would buy nothing and cost an allocation per long line.
const answers: string[] = [];
const kept = new Uint8Array(34);
let length = 0;      // cleaned characters on this line
let patternOk = true;

function finishLine(): void {
  const isLetter = (c: number) => c >= 65 && c <= 90;
  if (length < 2 || !isLetter(kept[0]) || !isLetter(kept[1])) {
    answers.push('XX INVALID');
  } else {
    const cc = String.fromCharCode(kept[0], kept[1]);
    let valid = patternOk && length >= 15 && length <= 34;
    if (valid) {
      // Move the first four characters to the end, letters worth 10-35.
      let rem = 0;
      for (let k = 0; k < length; k++) {
        const c = kept[(k + 4) % length];
        rem = c >= 48 && c <= 57
          ? (rem * 10 + c - 48) % 97
          : (rem * 100 + c - 55) % 97;
      }
      valid = rem === 1;
    }
    answers.push(valid ? `${cc} VALID` : `${cc} INVALID`);
  }
  length = 0;
  patternOk = true;
}

for (let i = 0; i < data.length; i++) {
  let c = data[i];
  if (c === 10) { finishLine(); continue; }        // LF ends the line
  if (c === 32) continue;                          // spaces are removed
  if (c >= 97 && c <= 122) c -= 32;                // upper-case a-z
  if (length < 34) kept[length] = c;
  // Pattern: two letters, two digits, then letters/digits only. Any
  // other byte (punctuation, a UTF-8 byte of a non-ASCII letter) fails.
  if (length < 2) { if (c < 65 || c > 90) patternOk = false; }
  else if (length < 4) { if (c < 48 || c > 57) patternOk = false; }
  else if (!((c >= 65 && c <= 90) || (c >= 48 && c <= 57))) patternOk = false;
  length++;
}
// The final LF starts no further line; a file without one still has a
// last line to answer when it holds any cleaned character or spaces.
if (data.length && data[data.length - 1] !== 10) finishLine();

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, name.slice(0, -3) + '.out'),
  answers.length ? answers.join('\n') + '\n' : '');
