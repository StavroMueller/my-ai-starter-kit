import { audience, hook, productDir } from "./product.mjs";

const rejection = [
  /^\s*(no|nope|wrong|stop|undo|ugh)\b/i,
  /\b(that'?s|this is|it'?s) (wrong|not right|not what i)/i,
  /\b(i (already )?(told|said|asked)|not what i (asked|wanted|meant))\b/i,
  /\b(don'?t|do not|never) (do|use|say|write|put|add|change) /i,
  /\bwhy (did|would) you\b/i,
];

hook((input) => {
  const prompt = input.prompt ?? "";
  if (!rejection.some((pattern) => pattern.test(prompt))) return null;
  const product = productDir();
  const lines = [
    "This message may reject a piece of work. When it does, fix the work, then write the ruling down so it holds in every later session:",
    "follow \"Record mode\" in the house-rules skill, writing into the product's rule files. Without that skill, add the rule to the product file that owns the topic, in the house format.",
    "When the message is not a rejection, ignore this note.",
  ];
  if (audience(product) === "not technical") {
    lines.push("Tell the owner in one plain sentence that this will not happen again. Do not name the skill or the file.");
  }
  return { hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: lines.join("\n") } };
});
