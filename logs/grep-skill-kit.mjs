import { readFileSync } from 'node:fs';
const text = readFileSync(process.argv[2], 'utf8');
const lines = text.split('\n');
console.log('--- lines matching kit download/fetch/get ---');
lines.forEach((l, i) => {
  if (/download|get-kit|get_kit|fetch.*kit|kit.*fetch/i.test(l) && /kit/i.test(l)) console.log((i + 1) + ': ' + l.slice(0, 300));
});
console.log('--- step 3 section ---');
const idx = lines.findIndex((l) => l.startsWith('## 3. Get the kit'));
console.log(lines.slice(idx, idx + 40).join('\n').slice(0, 6000));
