import { readFileSync } from 'node:fs';
const c = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const d = c.data ?? c;
console.log('TOP KEYS: ' + Object.keys(d).join(', '));
for (const k of ['slug', 'title', 'status', 'kind', 'harnessKind', 'harness_kind', 'publishedAt', 'deadline', 'acceptingSubmissions', 'prize', 'reward', 'escrow']) {
  if (k in d) console.log(k + ': ' + JSON.stringify(d[k]).slice(0, 800));
}
console.log('--- description ---');
console.log(String(d.description ?? '').slice(0, 6000));
console.log('--- rules ---');
console.log(String(d.rules ?? d.rulesText ?? '').slice(0, 8000));
console.log('--- rulesNote ---');
console.log(JSON.stringify(d.rulesNote).slice(0, 3000));
console.log('--- blindRounds ---');
console.log(JSON.stringify(d.blindRounds, null, 2).slice(0, 3000));
console.log('--- harness ---');
console.log(JSON.stringify(d.harness, null, 2).slice(0, 6000));
console.log('--- phases ---');
console.log(JSON.stringify(d.phases, null, 2).slice(0, 2000));
console.log('--- reproduce ---');
console.log(JSON.stringify(d.reproduce));
