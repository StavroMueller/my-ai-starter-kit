import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { audience, hook, isKitSession, productDir, readText, recordedProduct } from "./product.mjs";

function unsavedChanges(product) {
  if (!existsSync(join(product, ".git"))) return false;
  return execFileSync("git", ["-C", product, "status", "--porcelain"], { encoding: "utf8" }).trim() !== "";
}

function planStatus(product) {
  const plan = readText(join(product, "docs", "app-plan.md"));
  const screens = [...plan.matchAll(/^### (.+)\n(?:(?!### )[\s\S])*?^Status: (Built|Not built)\s*$/gm)];
  if (screens.length === 0) return null;
  const built = screens.filter((screen) => screen[2] === "Built").length;
  const next = screens.find((screen) => screen[2] === "Not built");
  return `App plan: ${built} of ${screens.length} screens built${next ? `; the next is "${next[1]}"` : ", all of them"}.`;
}

hook((input) => {
  const product = productDir();
  const owner = audience(product);
  const lines = [];

  const recorded = recordedProduct();
  if (isKitSession()) {
    lines.push(`The product worked on last time is ${product}. Before working on it, check the person means this one.`);
  } else if (recorded && !existsSync(recorded)) {
    lines.push(`The product worked on last time was at ${recorded}, and that folder is gone. Ask the person where the product is now, then record its folder in .claude/product.`);
  }
  if (owner === "not technical") {
    lines.push(`Audience: the owner is not technical. Every message follows "Audience" in ${join(product, "CLAUDE.md")}: plain words, no code names, paths or commands.`);
  } else if (owner === "technical") {
    lines.push("Audience: the owner is technical.");
  }
  const rules = readText(join(product, "CLAUDE.md"));
  if (owner && !/^## (?!Working with)/m.test(rules)) {
    lines.push("House rules have not been written for this product yet: run house-rules quick before building.");
  }
  if (owner === "not technical" && unsavedChanges(product)) {
    lines.push("The product has changes that are not in a save point. Raise them with the owner as \"Git rules\" in its CLAUDE.md says: say what they change on screen, then ask whether to save them or throw them away.");
  }
  const status = planStatus(product);
  if (status) lines.push(status);
  if (existsSync(join(product, "ios")) && !status) {
    lines.push("The product has an iPhone app but no screen plan with statuses.");
  }

  if (lines.length === 0) return null;
  if (input.source === "compact") lines.unshift("The conversation was just summarized. These facts still hold:");
  return { hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: lines.join("\n") } };
});
