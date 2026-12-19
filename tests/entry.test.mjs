import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
function run(input) {
  const inputDir = mkdtempSync(join(tmpdir(), 'in-'));
  const outputDir = mkdtempSync(join(tmpdir(), 'out-'));
  writeFileSync(join(inputDir, 'case.in'), input);
  const r = spawnSync(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, MAKEFUN_INPUT_DIR: inputDir, MAKEFUN_OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });
  assert.equal(r.status, 0, r.stderr);
  return readFileSync(join(outputDir, 'case.out'), 'utf8');
}
test('brief example', () => {
  assert.equal(
    run('GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n'),
    'GB VALID\nDE INVALID\nXX INVALID\n');
});
test('case, spacing and check digits 00/01/99 are not special', () => {
  assert.equal(
    run('gb82 west 1234 5698 7654 32\n  GB82  WEST 1234 5698 7654 32  \n' +
        'DE89 3704 0044 0532 0130 00\nXX831234567890123456\n'),
    'GB VALID\nGB VALID\nDE VALID\nXX VALID\n');
});
test('empty, short, punctuated and non-ASCII lines', () => {
  assert.equal(
    run('\n   \nA\nAB\nGB82-WEST-1234-5698-7654-32\nÉB363604407884533003\n' +
        'GB8A WEST 1234 5698 7654 32\nAZ17206969X829\n'),
    'XX INVALID\nXX INVALID\nXX INVALID\nAB INVALID\nGB INVALID\n' +
    'XX INVALID\nGB INVALID\nAZ INVALID\n');
});
