// The declarations emitted by `tsc` describe an ES module, but the files they
// sit next to are CommonJS (`module.exports = MessageFormat`). Node.js and
// Deno both hand ESM importers the `module.exports` value as the default
// import, so for them the default export is the MessageFormat class itself,
// not a module namespace object.
//
// The .d.mts copies written here describe that view of the package, and are
// what the `import` condition of the package exports selects for types.
// Relative specifiers are rewritten to `.mjs`, so that each .d.mts file
// resolves to the .d.mts flavour of its neighbours rather than the .d.ts one.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const lib = new URL('../lib/', import.meta.url);
const relative = /((?:from|import)\s*\(?\s*')(\.\/[^']+)(')/g;
const isComment = line => /^\s*(\*|\/\/|\/\*)/.test(line);

for (const name of readdirSync(lib)) {
  if (!name.endsWith('.d.ts')) continue;
  const dts = readFileSync(new URL(name, lib), 'utf8');
  const dmts = dts
    .split('\n')
    .map(line =>
      isComment(line) ? line : line.replace(relative, '$1$2.mjs$3')
    )
    .join('\n');
  writeFileSync(new URL(name.replace(/\.d\.ts$/, '.d.mts'), lib), dmts);
}
