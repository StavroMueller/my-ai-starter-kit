import { execFileSync } from "node:child_process";
import { join, resolve, sep } from "node:path";
import { audience, hook, isKitSession, productDir, readText, sessionDir } from "./product.mjs";

const forEveryone = [
  ["uploads the app to Apple", (command) => /\bxcodebuild\b[^\n]*-exportArchive\b|\baltool\b|\biTMSTransporter\b|\bfastlane\b/.test(command)],
  ["opens the paid Apple Developer Program sign-up", (command) => /developer\.apple\.com\/programs\/enroll/.test(command)],
];

const disposable = /(^|\/)(build|DerivedData|node_modules|screenshots|tmp)(\/|$)|\.xcresult\/?$|^\/(private\/)?tmp\//;

function deletesAFolder(command) {
  return command.split(/&&|\|\||;|\n|\|/).some((part) => {
    const words = part.trim().split(/\s+/);
    const rm = words.indexOf("rm");
    if (rm === -1) return false;
    const args = words.slice(rm + 1);
    const recursive = args.some((arg) => /^-[a-zA-Z]*[rR]/.test(arg) || arg === "--recursive");
    const targets = args.filter((arg) => !arg.startsWith("-")).map((arg) => arg.replace(/^["']|["']$/g, ""));
    return recursive && targets.some((target) => !disposable.test(target));
  });
}

const forNotTechnical = [
  ["rewrites published history", (command) => /\bgit\s+push\b[^\n]*(--force\b|--force-with-lease\b|\s-f\b)/.test(command)],
  ["deletes a folder", deletesAFolder],
];

const ask = (reason) => ({
  hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: reason },
});
const deny = (reason) => ({
  hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason },
});

function auditIsCurrent(product) {
  const audited = readText(join(product, ".claude", "holocron-audit.last")).trim();
  const head = execFileSync("git", ["-C", product, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  return audited === head;
}

hook((input) => {
  const product = productDir();
  const owner = audience(product);
  const tool = input.tool_name;
  const toolInput = input.tool_input ?? {};

  if (tool === "Bash") {
    const command = toolInput.command ?? "";
    const rules = owner === "not technical" ? [...forEveryone, ...forNotTechnical] : forEveryone;
    const hit = rules.find(([, matches]) => matches(command));
    if (hit) return ask(`This command ${hit[0]}. Check with the owner before it runs.`);
    if (owner === "technical" && /\bgh\s+pr\s+create\b/.test(command) && !auditIsCurrent(product)) {
      return deny("Run holocron-audit on this branch's changes before opening a pull request. The audit records the commit it read in .claude/holocron-audit.last.");
    }
    return null;
  }

  const path = toolInput.file_path ?? toolInput.notebook_path;
  if (path && isKitSession()) {
    const target = resolve(path);
    const kit = resolve(sessionDir());
    const pointer = join(kit, ".claude", "product");
    if (target.startsWith(kit + sep) && target !== pointer && !target.startsWith(resolve(product) + sep)) {
      return ask(`This writes into the starter kit, not the product at ${product}. The kit holds only the skills.`);
    }
  }
  return null;
});
