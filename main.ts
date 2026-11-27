// Writes the Moon's one-line comeback to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Fixed literal, no randomness, no timestamps, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I am not your therapist. I am a rock with good lighting, and I have heard enough.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

if (TEXT.length < 1 || TEXT.length > 240) {
  console.error(`entry length ${TEXT.length} is outside the 1-240 gate`);
  process.exit(1);
}
if (TEXT.trim().length === 0) {
  console.error("entry is only whitespace");
  process.exit(1);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  console.error("entry must be a single line with no newline");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT, "utf8");

// Read back and verify byte-for-byte with a Buffer comparison
// (no decoding ambiguity: compare raw bytes, not decoded strings).
const writtenBuf = readFileSync(outFile);
const expectedBuf = Buffer.from(TEXT, "utf8");
if (!writtenBuf.equals(expectedBuf)) {
  console.error("verification failed: entry.txt bytes do not match the expected text");
  process.exit(1);
}
if (writtenBuf.length !== expectedBuf.length) {
  console.error(
    `verification failed: entry.txt is ${writtenBuf.length} bytes, expected ${expectedBuf.length}`,
  );
  process.exit(1);
}
if (writtenBuf.includes(0x0a) || writtenBuf.includes(0x0d)) {
  console.error("verification failed: entry.txt contains a newline byte");
  process.exit(1);
}

console.log(`wrote ${outFile} (${TEXT.length} characters)`);
