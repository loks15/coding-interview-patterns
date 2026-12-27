// Reads data/patterns.json and works out every path and URL from it, so no
// script hard-codes a pattern.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export function loadData() {
  return JSON.parse(readFileSync(join(ROOT, "data", "patterns.json"), "utf8"));
}

// Every pattern with its group attached, in reading order.
export function allPatterns(data) {
  return data.groups.flatMap((group) => group.patterns.map((pattern) => ({ ...pattern, group })));
}

export function counts(data) {
  const patterns = allPatterns(data);
  const problems = new Set(patterns.flatMap((p) => p.problems.map((q) => q.slug)));
  return { patterns: patterns.length, problems: problems.size };
}

// Paths relative to the repository root.
export const groupDir = (group) => `patterns/${group.id}`;
export const patternDir = (pattern) => `patterns/${pattern.group.id}/${pattern.slug}`;
export const jsFile = (pattern) => `${pattern.slug}.js`;
export const pyFile = (pattern) => `${pattern.slug.replace(/-/g, "_")}.py`;

// Pages on the site.
export const patternUrl = (data, pattern) => `${data.site}/patterns/${pattern.slug}/`;
export const problemUrl = (data, problem) => `${data.site}/problems/${problem.slug}/`;

export const DIFFICULTIES = ["easy", "medium", "hard"];
