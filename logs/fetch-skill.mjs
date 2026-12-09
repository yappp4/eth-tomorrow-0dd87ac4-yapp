import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const res = await fetch('https://make.fun/skill.md', { headers: { Accept: 'text/markdown' } });
const text = await res.text();
writeFileSync(process.argv[2], text);
console.log('status=' + res.status + ' bytes=' + text.length + ' sha256=' + createHash('sha256').update(text).digest('hex'));
const m = text.match(/version: "[^"]+"/);
console.log('version line: ' + (m ? m[0] : 'none'));
