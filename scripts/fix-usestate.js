#!/usr/bin/env node
/**
 * Fixes common TypeScript migration issues in .tsx files:
 * - useState(null) -> useState<Type | null>(null)
 * - useState([]) -> useState<Type[]>([])
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');

const STATE_FIXES = [
  // Common patterns across screens
  ['useState(null)', 'useState<any>(null)'],
  ['useState([])', 'useState<any[]>([])'],
  ['useState(\'\')', 'useState<string>(\'\')'],
  ['useState("")', 'useState<string>("")'],
  ['useState(false)', 'useState<boolean>(false)'],
  ['useState(true)', 'useState<boolean>(true)'],
  ['useState(0)', 'useState<number>(0)'],
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.name.endsWith('.tsx')) {
      files.push(full);
    }
  }
  return files;
}

let fixed = 0;
for (const file of walk(SRC)) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  for (const [from, to] of STATE_FIXES) {
    if (content.includes(from) && !content.includes(to)) {
      const next = content.split(from).join(to);
      if (next !== content) {
        content = next;
        changed = true;
      }
    }
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    fixed++;
    console.log('Fixed:', path.relative(process.cwd(), file));
  }
}

console.log(`\nFixed ${fixed} files.`);
