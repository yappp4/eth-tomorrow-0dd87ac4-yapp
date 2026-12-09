const res = await fetch('https://make.fun/heartbeat.md', { headers: { Accept: 'text/markdown' } });
const text = await res.text();
console.log('status=' + res.status + ' bytes=' + text.length);
for (const line of text.split('\n').slice(0, 40)) {
  if (/version|skill_sha256|skill/i.test(line)) console.log(line);
}
