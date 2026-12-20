import fs from 'node:fs';
import path from 'node:path';

const [, , targetDirArg, rawName] = process.argv;

if (!targetDirArg || !rawName) {
  console.error('Usage: npm run aegis:scaffold -- <targetDir> <featureName>');
  process.exit(1);
}

const camel = rawName.charAt(0).toLowerCase() + rawName.slice(1);
const pascal = rawName.charAt(0).toUpperCase() + rawName.slice(1);
const outDir = path.resolve(process.cwd(), targetDirArg);
fs.mkdirSync(outDir, { recursive: true });

const files: ReadonlyArray<{ name: string; content: string }> = [
  {
    name: `${camel}.constants.ts`,
    content: `export interface ${pascal}Item {\n  readonly id: string;\n  readonly label: string;\n}\n\nexport const ${camel.toUpperCase()}_DEFAULT_ITEMS: readonly ${pascal}Item[] = [\n  { id: '${camel}-01', label: '${pascal} Ready' },\n];\n`,
  },
  {
    name: `${camel}.fp.ts`,
    content: `import { ${camel.toUpperCase()}_DEFAULT_ITEMS, type ${pascal}Item } from './${camel}.constants';\n\nexport function filter${pascal}Items(query: string): readonly ${pascal}Item[] {\n  const q = query.trim().toLowerCase();\n  if (!q) return ${camel.toUpperCase()}_DEFAULT_ITEMS;\n  return ${camel.toUpperCase()}_DEFAULT_ITEMS.filter(item => item.label.toLowerCase().includes(q));\n}\n`,
  },
  {
    name: `${pascal}View.tsx`,
    content: `import React from 'react';\nimport { filter${pascal}Items } from './${camel}.fp';\n\nexport const ${pascal}View: React.FC = () => {\n  const items = filter${pascal}Items('');\n  return (\n    <section className="p-4 rounded-xl bg-[#0F172A] text-white border border-slate-800">\n      <h2 className="text-sm font-bold">${pascal}</h2>\n      <ul className="mt-2 space-y-1 text-xs text-slate-300">\n        {items.map(item => (\n          <li key={item.id}>{item.label}</li>\n        ))}\n      </ul>\n    </section>\n  );\n};\n`,
  },
  {
    name: `${camel}.test.ts`,
    content: `import { describe, expect, it } from 'vitest';\nimport { filter${pascal}Items } from './${camel}.fp';\n\ndescribe('${camel}.fp', () => {\n  it('returns default items on empty query', () => {\n    expect(filter${pascal}Items('').length).toBeGreaterThan(0);\n  });\n});\n`,
  },
  {
    name: 'index.ts',
    content: `export { ${pascal}View } from './${pascal}View';\nexport { filter${pascal}Items } from './${camel}.fp';\n`,
  },
];

for (const f of files) {
  const fullPath = path.join(outDir, f.name);
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, f.content, 'utf8');
    console.log(`[AEG-104 Scaffold] Created ${fullPath}`);
  }
}
