import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const d = r.data ?? r;
console.log('--- how_to_submit.method/fields/entry_message_template ---');
const h = d.how_to_submit ?? {};
console.log('method: ' + JSON.stringify(h.method));
console.log('fields: ' + JSON.stringify(h.fields).slice(0, 2000));
console.log('entry_message_template: ' + JSON.stringify(h.entry_message_template).slice(0, 3000));
console.log('content_type: ' + JSON.stringify(h.content_type));
console.log('auth: ' + JSON.stringify(h.auth));
console.log('--- blind_rounds (reqs) ---');
console.log(JSON.stringify(d.blind_rounds, null, 2).slice(0, 2000));
console.log('--- handed_over_places ---');
console.log(JSON.stringify(d.handed_over_places));
console.log('--- checks with thresholds (id | threshold | applies) ---');
for (const c of (d.checks ?? [])) {
  console.log(c.check + ' | ' + JSON.stringify(c.threshold) + ' | applies=' + c.applies);
}
console.log('--- escrow ---');
console.log(JSON.stringify(d.escrow, null, 2).slice(0, 1500));
