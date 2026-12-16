import { existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { audience, currentTurn, hook, productDir } from "./product.mjs";

function newest(dir, extension) {
  if (!existsSync(dir)) return 0;
  let latest = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (entry.isFile() && entry.name.endsWith(extension)) {
      latest = Math.max(latest, statSync(join(entry.parentPath, entry.name)).mtimeMs);
    }
  }
  return latest;
}

function changedSwiftThisTurn(turn, product) {
  return turn.some((entry) =>
    (entry.message?.content ?? []).some?.(
      (block) =>
        block.type === "tool_use" &&
        ["Write", "Edit", "MultiEdit"].includes(block.name) &&
        String(block.input?.file_path ?? "").endsWith(".swift") &&
        resolve(block.input.file_path).startsWith(resolve(product)),
    ),
  );
}

function lastReplyText(turn) {
  for (const entry of [...turn].reverse()) {
    if (entry.type !== "assistant") continue;
    const blocks = entry.message?.content ?? [];
    const text = blocks.filter((block) => block.type === "text").map((block) => block.text).join("\n");
    if (text) return text;
  }
  return "";
}

function askedForDetail(prompt) {
  const content = prompt?.message?.content;
  const text = typeof content === "string" ? content : (content ?? []).map((block) => block.text ?? "").join(" ");
  return /\b(commands?|code|terminal|backticks?|file names?|paths?|technical|error messages?)\b/i.test(text);
}

const technicalShapes = [
  ["code formatting", /`[^`\n]+`/],
  ["a file path", /(^|[\s(])(\/Users\/|~\/|\.\/|\/private\/)\S+/m],
  ["a file name", /\b[\w-]+\.(swift|mjs|js|ts|tsx|json|plist|pbxproj|sh|py|yml|yaml|xcodeproj)\b/],
  ["a command", /^\s*\$ |\b(xcodebuild|xcrun|simctl|git (push|commit|status)|npm|node) /m],
  ["an error trace", /\b(error|warning): .+:\d+(:\d+)?/i],
];

hook((input) => {
  if (input.stop_hook_active) return null;
  const product = productDir();
  const turn = currentTurn(input.transcript_path);
  const problems = [];

  const ios = join(product, "ios");
  if (changedSwiftThisTurn(turn, product) && newest(ios, ".swift") > newest(join(ios, "screenshots"), ".png")) {
    problems.push(
      `The app's code changed this turn after the last screenshot. Run the prototype-to-ios skill's scripts/sim.sh (run or walk) on ${ios} and show the result before replying.`,
    );
  }

  if (audience(product) === "not technical" && !askedForDetail(turn[0])) {
    const reply = lastReplyText(turn);
    const found = technicalShapes.filter(([, pattern]) => pattern.test(reply)).map(([name]) => name);
    if (found.length > 0) {
      problems.push(
        `The owner is not technical, and this reply shows ${found.join(", ")}. Rewrite it in plain words: say what changed in the app and what the owner will see, and offer the technical detail instead of showing it.`,
      );
    }
  }

  if (problems.length === 0) return null;
  return { decision: "block", reason: problems.join("\n") };
});
