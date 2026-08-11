#!/usr/bin/env node
/**
 * Migrates .js files under src/ to .ts or .tsx
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');

function hasJsx(content) {
  return (
    /<\w[\w.-]*[\s/>]/.test(content) ||
    /<\/\w+>/.test(content) ||
    /<>/.test(content) ||
    /<\/>/.test(content)
  );
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.name.endsWith('.js')) {
      files.push(full);
    }
  }
  return files;
}

const jsFiles = walk(SRC);
let converted = 0;

for (const file of jsFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const ext = hasJsx(content) ? '.tsx' : '.ts';
  const newFile = file.replace(/\.js$/, ext);

  if (fs.existsSync(newFile)) {
    console.log(`Skip (exists): ${newFile}`);
    continue;
  }

  fs.writeFileSync(newFile, content, 'utf8');
  fs.unlinkSync(file);
  console.log(`Converted: ${path.relative(process.cwd(), file)} -> ${ext}`);
  converted++;
}

console.log(`\nDone. Converted ${converted} files.`);
