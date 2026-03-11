const fs = require('fs');

const path = '/Users/kishanvaghasiya/Desktop/React_Native/SmartKhedut/src/screen/CropScanner/CropDiseaseScanner.js';
let content = fs.readFileSync(path, 'utf8');

// Replace style usages
content = content.replace(/\bscn\./g, 'styles.scn_');
content = content.replace(/\bhp\./g, 'styles.hp_');
content = content.replace(/\bana\./g, 'styles.ana_');
content = content.replace(/\bms\./g, 'styles.ms_');

// Extract all StyleSheet.create contents
let stylesObjStrings = [];

function extractAndRemove(regex, prefix) {
  let match = regex.exec(content);
  if (match) {
    const fullMatch = match[0];
    const innerObj = match[1];
    
    // We prefix the keys inside the object. Wait, it's easier to just parse it or simple regex prefixing.
    // The keys are at the start of the line or after a comma, ignoring comments.
    // Actually, simple regex to prefix keys:
    let prefixedInner = innerObj.replace(/^([ \t]*)([a-zA-Z0-9_]+)([ \t]*:)/gm, `$1${prefix}_$2$3`);
    
    stylesObjStrings.push(`  // --- ${prefix.toUpperCase()} STYLES ---`);
    stylesObjStrings.push(prefixedInner);
    
    content = content.replace(fullMatch, '');
  }
}

extractAndRemove(/const scn = StyleSheet\.create\(\{([\s\S]*?)\}\);/, 'scn');
extractAndRemove(/const hp = StyleSheet\.create\(\{([\s\S]*?)\}\);/, 'hp');
extractAndRemove(/const ana = StyleSheet\.create\(\{([\s\S]*?)\}\);/, 'ana');
extractAndRemove(/const ms = StyleSheet\.create\(\{([\s\S]*?)\}\);/, 'ms');

// Append the combined StyleSheet
content += `
const styles = StyleSheet.create({
${stylesObjStrings.join('\n')}
});
`;

fs.writeFileSync(path, content, 'utf8');
console.log('Done refactoring styles!');
