import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Payments are broken (it worked perfectly in staging)";

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

if (entry.length < 1 || entry.length > 140) {
  fail(`entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  fail("entry must be a single line");
}

const open = entry.indexOf("(");
if (open < 0 || !entry.endsWith(")")) {
  fail("entry must end with a parenthetical reason");
}

const alertPart = entry.slice(0, open).trim();
const alertWords = alertPart.split(/\s+/).filter(Boolean);
if (alertWords.length !== 3) {
  fail(`alert before the parenthesis must be exactly three words, got ${alertWords.length}`);
}

const reason = entry.slice(open + 1, -1).trim();
if (reason.length === 0) {
  fail("parenthetical reason must not be empty");
}
if (reason.includes("(") || reason.includes(")")) {
  fail("parenthetical reason must not contain nested parentheses");
}
if (entry !== entry.trim()) {
  fail("entry must not have leading or trailing whitespace");
}

const outPath = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  fail("read-back does not match the entry text");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  fail(`output mode must be 0644, got ${mode.toString(8)}`);
}
console.log(entry);
