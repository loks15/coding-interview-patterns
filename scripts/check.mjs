// Runs every ```js block in README.md and checks each
// `console.log(x); // expected` line. Run: node scripts/check.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual, inspect } from "node:util";
import vm from "node:vm";

const readme = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "README.md"), "utf8");
const blocks = [...readme.matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1]);

let checks = 0;
let failures = 0;
blocks.forEach((code, n) => {
  const source = code.replace(
    /^console\.log\((.*)\); \/\/ (.*)$/gm,
    (_, expr, expected) => `__check(${expr}, ${expected}, ${JSON.stringify(expr)});`,
  );
  const context = vm.createContext({
    __check(actual, expected, expr) {
      checks++;
      if (!isDeepStrictEqual(actual, expected)) {
        failures++;
        console.error(`Block ${n + 1}: ${expr} gave ${inspect(actual)}, expected ${inspect(expected)}`);
      }
    },
  });
  try {
    vm.runInContext(source, context);
  } catch (error) {
    failures++;
    console.error(`Block ${n + 1} threw: ${error.message}`);
  }
});

if (blocks.length === 0) failures++;
console.log(`${blocks.length} blocks, ${checks} checks, ${failures} failures`);
process.exit(failures ? 1 : 0);
