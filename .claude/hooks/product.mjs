import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const sessionDir = () => process.env.CLAUDE_PROJECT_DIR || process.cwd();

export function recordedProduct() {
  const pointer = join(sessionDir(), ".claude", "product");
  return existsSync(pointer) ? readFileSync(pointer, "utf8").trim() : "";
}

export function productDir() {
  const recorded = recordedProduct();
  return recorded && existsSync(recorded) ? resolve(recorded) : sessionDir();
}

export const isKitSession = () => resolve(productDir()) !== resolve(sessionDir());

export function readText(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

export function audience(product) {
  const rules = readText(join(product, "CLAUDE.md"));
  const section = (rules.split(/^### Audience\s*$/m)[1]?.split(/^#{1,3} /m)[0] ?? "").replace(/\s+/g, " ");
  if (/does not read code/.test(section)) return "not technical";
  if (/reads code/.test(section)) return "technical";
  return null;
}

export function currentTurn(transcriptPath) {
  const entries = readText(transcriptPath)
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
  const isPrompt = (entry) => {
    if (entry.type !== "user" || !entry.message || entry.isMeta) return false;
    const content = entry.message.content;
    return typeof content === "string" || content.some((block) => block.type === "text");
  };
  const start = entries.findLastIndex(isPrompt);
  return entries.slice(Math.max(start, 0));
}

export function hook(main) {
  let raw = "";
  process.stdin.on("data", (chunk) => (raw += chunk));
  process.stdin.on("end", () => {
    try {
      const output = main(JSON.parse(raw || "{}"));
      if (output) process.stdout.write(JSON.stringify(output));
    } catch {
    }
    process.exit(0);
  });
}
