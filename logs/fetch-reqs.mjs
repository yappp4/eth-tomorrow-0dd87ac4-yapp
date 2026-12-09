import { writeFileSync } from 'node:fs';
const slug = 'u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4';
const outReqs = process.argv[2];
const outComp = process.argv[3];
async function get(url, out) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  const text = await res.text();
  writeFileSync(out, text);
  console.log(url + ' -> status=' + res.status + ' bytes=' + text.length);
}
await get('https://make.fun/api/competitions/' + slug + '/requirements', outReqs);
await get('https://make.fun/api/competitions/' + slug, outComp);
