import { execFileSync } from "node:child_process";
import { basename } from "node:path";
import { audience, hook, productDir } from "./product.mjs";

hook((input) => {
  if (process.platform !== "darwin") return null;
  const product = productDir();
  if (audience(product) !== "not technical") return null;
  const message = input.message || "Claude is waiting for you.";
  execFileSync("osascript", [
    "-e", "on run argv",
    "-e", "display notification (item 1 of argv) with title (item 2 of argv)",
    "-e", "end run",
    message,
    basename(product),
  ]);
  return null;
});
