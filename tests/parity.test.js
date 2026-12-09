/**
 * Parity checks: every tool in TOOLS must have a calculation module, a real
 * test that imports that module, and a UI module wired to its id. The reverse
 * is checked too, so a module can never drift away from the tool list.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { TOOLS } from '../src/data/tools.js';

const root = join(import.meta.dirname, '..');
const testDir = join(root, 'tests');

// Modules are named after the tool id in kebab-case: wordCounter -> word-counter.js
const moduleName = (tool) => tool.id.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

// Map every calculator module imported by a test file to whether that test file
// actually asserts something. Reading imports means a renamed test file still
// counts, and an empty file named *.test.js does not.
function calculatorImports() {
  const imported = new Map();
  for (const file of readdirSync(testDir).filter((name) => name.endsWith('.test.js'))) {
    const source = readFileSync(join(testDir, file), 'utf8');
    const asserts = /\bexpect\(/.test(source);
    for (const match of source.matchAll(/from\s+['"](?:\.\.\/)+src\/tools\/([a-z0-9-]+)\.js['"]/g)) {
      if (!imported.has(match[1])) imported.set(match[1], new Set());
      imported.get(match[1]).add(asserts);
    }
  }
  return imported;
}

describe('tool parity', () => {
  const imported = calculatorImports();

  it('has unique tool ids and slugs', () => {
    expect(new Set(TOOLS.map((tool) => tool.id)).size).toBe(TOOLS.length);
    expect(new Set(TOOLS.map((tool) => tool.slug)).size).toBe(TOOLS.length);
  });

  for (const tool of TOOLS) {
    it(`${tool.id} has a calculation module, a real test and a UI module`, () => {
      const name = moduleName(tool);
      expect(readFileSync(join(root, 'src/tools', `${name}.js`), 'utf8').length).toBeGreaterThan(0);
      expect(imported.get(name)?.has(true)).toBe(true);
      expect(readFileSync(join(root, 'src/ui', `${name}.js`), 'utf8')).toContain(`id: '${tool.id}'`);
    });
  }

  it('has no calculator module outside TOOLS', () => {
    const onDisk = readdirSync(join(root, 'src/tools'))
      .filter((name) => name.endsWith('.js'))
      .map((name) => name.replace(/\.js$/, ''));
    expect(new Set(onDisk)).toEqual(new Set(TOOLS.map(moduleName)));
  });
});
