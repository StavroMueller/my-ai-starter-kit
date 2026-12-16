import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { audience, hook, productDir, sessionDir } from "./product.mjs";

hook((input) => {
  const product = productDir();
  if (audience(product) !== "technical") return null;
  const file = input.tool_input?.file_path ?? "";
  if (!file.endsWith(".md")) return null;
  const checker = [
    join(product, "tools", "copy-check", "check.mjs"),
    join(sessionDir(), ".claude", "skills", "house-rules", "scripts", "copy-check.mjs"),
  ].find(existsSync);
  if (!checker) return null;
  try {
    execFileSync(process.execPath, [checker, file], { encoding: "utf8", stdio: "pipe" });
    return null;
  } catch (failure) {
    const failures = String(failure.stdout ?? "").split("\n").filter((line) => line.includes("FAIL"));
    if (failures.length === 0) return null;
    return { decision: "block", reason: `The prose checker failed on ${file}:\n${failures.join("\n")}` };
  }
});
