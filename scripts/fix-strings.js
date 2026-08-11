#!/usr/bin/env node
/**
 * Removes duplicate keys from translation object literals in strings.ts
 * (JS allows duplicates; TS does not — last value wins in runtime)
 */
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'localization', 'strings.ts');
let content = fs.readFileSync(filePath, 'utf8');

function dedupeLocaleBlock(block) {
  const lines = block.split('\n');
  const result = [];
  const keyLineIndex = new Map();

  const keyLineRegex = /^(\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(keyLineRegex);
    if (match) {
      const key = match[2];
      if (keyLineIndex.has(key)) {
        const prevIdx = keyLineIndex.get(key);
        result[prevIdx] = null;
      }
      keyLineIndex.set(key, result.length);
    }
    result.push(line);
  }

  return result.filter((line) => line !== null).join('\n');
}

const localeRegex = /(\s+(?:en|gu|hi):\s*\{)([\s\S]*?)(\n\s+\},)/g;

content = content.replace(localeRegex, (full, open, body, close) => {
  return open + dedupeLocaleBlock(body) + close;
});

// Add types at the end
const typeExport = `

export type LanguageCode = 'en' | 'gu' | 'hi';
export type Strings = typeof translations.en;

export const getLocalizedStrings = (languageCode: string): Strings => {
  const code = languageCode as LanguageCode;
  return translations[code] || translations.en;
};

export default translations;
`;

// Remove old getLocalizedStrings export
content = content.replace(
  /\nexport const getLocalizedStrings[\s\S]*?export default translations;\s*$/,
  typeExport
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Deduped strings.ts and added types');
