// Checks the whole repository. Run: npm run check
//   1. Every pattern in data/patterns.json has a complete folder, and every
//      folder is in the data.
//   2. Every JavaScript and Python template runs, and each
//      `console.log(x); // result` or `print(x)  # result` line gives that result.
//   3. Everything scripts/build.mjs generates is up to date.
//   4. Every relative link and image in the Markdown files points to a file
//      that exists.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { isDeepStrictEqual, inspect } from "node:util";
import vm from "node:vm";
import { build } from "./build.mjs";
import {
  DIFFICULTIES, ROOT, allPatterns, jsFile, loadData, patternDir, pyFile,
} from "./lib/data.mjs";

const errors = [];
const fail = (message) => errors.push(message);
const data = loadData();
const patterns = allPatterns(data);

// 1. Data and folders agree.
const seen = new Set();
for (const p of patterns) {
  if (seen.has(p.slug)) fail(`data: pattern ${p.slug} is listed twice`);
  seen.add(p.slug);
  for (const key of ["title", "signal", "time", "space", "needs"]) {
    if (!p[key]) fail(`data: ${p.slug} has no ${key}`);
  }
  for (const d of DIFFICULTIES) {
    if (!p.problems.some((q) => q.difficulty === d)) fail(`data: ${p.slug} has no ${d} problem`);
  }
  for (const q of p.problems) {
    if (!DIFFICULTIES.includes(q.difficulty)) fail(`data: ${q.slug} has difficulty "${q.difficulty}"`);
  }
  const dir = patternDir(p);
  for (const file of ["README.md", "diagram.mjs", jsFile(p), pyFile(p)]) {
    if (!existsSync(join(ROOT, dir, file))) fail(`${dir}/${file} is missing`);
  }
}
const listDirs = (path) => readdirSync(join(ROOT, path)).filter((name) => statSync(join(ROOT, path, name)).isDirectory());
for (const group of listDirs("patterns")) {
  if (!data.groups.some((g) => g.id === group)) fail(`patterns/${group}/ is not a group in data/patterns.json`);
  for (const slug of listDirs(`patterns/${group}`)) {
    if (!patterns.some((p) => p.group.id === group && p.slug === slug)) {
      fail(`patterns/${group}/${slug}/ is not in data/patterns.json under ${group}`);
    }
  }
}

// 2a. JavaScript templates.
let jsChecks = 0;
for (const p of patterns) {
  const file = join(ROOT, patternDir(p), jsFile(p));
  if (!existsSync(file)) continue;
  const name = relative(ROOT, file);
  const source = readFileSync(file, "utf8").replace(
    /^console\.log\((.*)\); \/\/ (.*)$/gm,
    (_, expr, expected) => `__check(${expr}, ${expected}, ${JSON.stringify(expr)});`,
  );
  if (!source.includes("__check(")) fail(`${name} has no console.log(x); // result line`);
  const context = vm.createContext({
    __check(actual, expected, expr) {
      jsChecks++;
      if (!isDeepStrictEqual(actual, expected)) {
        fail(`${name}: ${expr} gave ${inspect(actual)}, expected ${inspect(expected)}`);
      }
    },
  });
  try {
    vm.runInContext(source, context, { filename: name });
  } catch (error) {
    fail(`${name} threw: ${error.message}`);
  }
}

// 2b. Python templates, run by python3 with the same kind of check.
let pyChecks = 0;
const PY_HARNESS = `
import json
__results = []
def __check(actual, expected, expr):
    __results.append([expr, repr(actual), repr(expected), actual == expected])
`;
for (const p of patterns) {
  const file = join(ROOT, patternDir(p), pyFile(p));
  if (!existsSync(file)) continue;
  const name = relative(ROOT, file);
  const source = readFileSync(file, "utf8").replace(
    /^print\((.*)\) {2}# (.*)$/gm,
    (_, expr, expected) => `__check((${expr}), (${expected}), ${JSON.stringify(expr)})`,
  );
  if (!source.includes("__check(")) fail(`${name} has no print(x)  # result line`);
  const program = `${PY_HARNESS}\n${source}\nprint("__RESULTS__" + json.dumps(__results))\n`;
  const run = spawnSync("python3", ["-I", "-"], { input: program, encoding: "utf8" });
  if (run.error) {
    fail(`python3 could not be started (${run.error.code}); install Python 3 to check the Python templates`);
    break;
  }
  const line = run.stdout.split("\n").find((l) => l.startsWith("__RESULTS__"));
  if (run.status !== 0 || !line) {
    fail(`${name} failed:\n${run.stderr.trim()}`);
    continue;
  }
  for (const [expr, actual, expected, ok] of JSON.parse(line.slice("__RESULTS__".length))) {
    pyChecks++;
    if (!ok) fail(`${name}: ${expr} gave ${actual}, expected ${expected}`);
  }
}

// 3. Generated files.
try {
  for (const path of await build({ check: true })) fail(`${path} is out of date: run npm run build`);
} catch (error) {
  fail(`build failed: ${error.message}`);
}

// 4. Relative links in Markdown.
function markdownFiles(path) {
  return readdirSync(join(ROOT, path)).flatMap((name) => {
    const rel = path ? `${path}/${name}` : name;
    if (name.startsWith(".") || name === "node_modules") return [];
    if (statSync(join(ROOT, rel)).isDirectory()) return markdownFiles(rel);
    return name.endsWith(".md") ? [rel] : [];
  });
}
let links = 0;
for (const file of markdownFiles("")) {
  const text = readFileSync(join(ROOT, file), "utf8").replace(/```[\s\S]*?```/g, "");
  const targets = [
    ...[...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
    ...[...text.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]),
  ];
  for (const target of targets) {
    if (/^(https?:|mailto:|#)/.test(target) || target.startsWith("../../issues")) continue;
    links++;
    const path = join(ROOT, dirname(file), target.split("#")[0]);
    if (!existsSync(path)) fail(`${file}: link to ${target} points nowhere`);
  }
}

console.log(`${patterns.length} patterns, ${jsChecks} JavaScript checks, ${pyChecks} Python checks, ${links} relative links`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("All checks passed.");
