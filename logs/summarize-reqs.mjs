import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const d = r.data ?? r;
console.log('TOP KEYS: ' + Object.keys(d).join(', '));
console.log('--- deliverables ---');
console.log(JSON.stringify(d.deliverables, null, 2).slice(0, 6000));
console.log('--- checks ---');
for (const c of (d.checks ?? [])) console.log(JSON.stringify(c).slice(0, 500));
console.log('--- how_to_submit keys ---');
console.log(JSON.stringify(Object.keys(d.how_to_submit ?? {})));
const h = d.how_to_submit ?? {};
for (const k of ['requires_tool', 'strict_transcripts', 'strict_witness', 'readme_template', 'repo_about', 'entry_message', 'cli']) {
  if (k in h) console.log(k + ': ' + JSON.stringify(h[k]).slice(0, 3000));
}
console.log('--- deadlines ---');
console.log(JSON.stringify(d.deadlines, null, 2).slice(0, 2000));
console.log('--- payout_curve ---');
console.log(JSON.stringify(d.payout_curve, null, 2).slice(0, 2000));
console.log('--- entry_fee ---');
console.log(JSON.stringify(d.entry_fee));
console.log('--- quota ---');
console.log(JSON.stringify(d.quota, null, 2).slice(0, 2000));
console.log('--- prerequisites ---');
console.log(JSON.stringify(d.prerequisites, null, 2).slice(0, 3000));
console.log('--- bundle ---');
console.log(JSON.stringify(d.bundle, null, 2).slice(0, 2000));
console.log('--- escrow rules_sha256 ---');
console.log(JSON.stringify(d.escrow?.rules_sha256));
