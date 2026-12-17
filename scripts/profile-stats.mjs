// Builds assets/generated/activity.svg from the public contribution calendar.
// Runs daily in GitHub Actions (.github/workflows/profile.yml). No dependencies.
import { writeFile, mkdir } from 'node:fs/promises';

const USER = process.env.GH_USER || 'foxfordkz-cyber';
const OUT = process.env.OUT || 'assets/generated/activity.svg';

const C = { ink: '#0b0b0d', panel: '#121215', line: '#26262c', paper: '#f3f2ee', muted: '#9b9ba4', accent: '#ff4f1f' };
const LEVELS = ['#1b1b20', '#4a1608', '#8a2a0c', '#cc3d12', '#ff4f1f'];
const SANS = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
const MONO = "'JetBrains Mono','Cascadia Code',Consolas,'Courier New',monospace";

const res = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'profile-stats' } });
if (!res.ok) throw new Error(`contributions page: HTTP ${res.status}`);
const html = await res.text();

const cells = new Map();
for (const m of html.matchAll(/data-date="(\d{4}-\d\d-\d\d)"[^>]*id="([^"]+)"[^>]*data-level="(\d)"/g)) {
  cells.set(m[2], { date: m[1], level: Number(m[3]), count: 0 });
}
for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g)) {
  const c = cells.get(m[1]);
  const n = m[2].match(/^([\d,]+) contribution/);
  if (c && n) c.count = Number(n[1].replace(/,/g, ''));
}
const days = [...cells.values()].sort((a, b) => a.date.localeCompare(b.date));
if (days.length < 300) throw new Error(`parsed only ${days.length} days — page format changed?`);

const total = days.reduce((s, d) => s + d.count, 0);
const active = days.filter((d) => d.count > 0).length;
const best = days.reduce((b, d) => (d.count > b.count ? d : b), days[0]);
let longest = 0, run = 0;
for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
let current = 0;
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].count > 0) current++;
  else if (i === days.length - 1) continue; // today may still be empty
  else break;
}

const fmt = (n) => n.toLocaleString('en-US');
const W = 1280, H = 250, CELL = 12, GAP = 3, GX = 420, GY = 58;
const first = new Date(days[0].date + 'T00:00:00Z');
const startDow = first.getUTCDay();
let rects = '';
days.forEach((d, i) => {
  const idx = i + startDow, col = Math.floor(idx / 7), row = idx % 7;
  const x = GX + col * (CELL + GAP), y = GY + row * (CELL + GAP);
  const delay = (col * 0.018).toFixed(3);
  rects += `<rect class="c" style="animation-delay:${delay}s" x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="2.5" fill="${LEVELS[d.level]}"><title>${d.date}: ${d.count}</title></rect>`;
});

const months = [];
let lastMonth = -1;
days.forEach((d, i) => {
  const m = Number(d.date.slice(5, 7));
  const col = Math.floor((i + startDow) / 7);
  if (m !== lastMonth && (i + startDow) % 7 === 0) {
    months.push(`<text x="${GX + col * (CELL + GAP)}" y="${GY - 10}" font-family="${MONO}" font-size="11" fill="${C.muted}">${new Date(d.date).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })}</text>`);
    lastMonth = m;
  }
});

const stat = (x, y, value, label) =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="28" font-weight="900" fill="${C.paper}">${value}</text>` +
  `<text x="${x}" y="${y + 20}" font-family="${MONO}" font-size="11" letter-spacing="1.5" fill="${C.muted}">${label}</text>`;

const legend = LEVELS.map((c, i) => `<rect x="${W - 150 + i * 16}" y="${H - 34}" width="12" height="12" rx="2.5" fill="${c}"/>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${fmt(total)} contributions in the last year">
<style>
  .c { animation: pop .35s ease-out both; transform-box: fill-box; transform-origin: center; }
  @keyframes pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
  .big { animation: rise .7s cubic-bezier(.2,1.4,.4,1) both; }
  @keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
</style>
<defs><clipPath id="f"><rect width="${W}" height="${H}" rx="14"/></clipPath></defs>
<g clip-path="url(#f)">
  <rect width="${W}" height="${H}" fill="${C.panel}"/>
  <rect width="6" height="${H}" fill="${C.accent}"/>
  <text x="34" y="44" font-family="${MONO}" font-size="13" font-weight="700" letter-spacing="2.5" fill="${C.accent}">ACTIVITY · LAST 12 MONTHS</text>
  <g class="big">
    <text x="32" y="112" font-family="${SANS}" font-size="64" font-weight="900" fill="${C.paper}">${fmt(total)}</text>
    <text x="34" y="136" font-family="${MONO}" font-size="13" letter-spacing="1.5" fill="${C.muted}">CONTRIBUTIONS</text>
  </g>
  ${stat(34, 190, current + 'd', 'CURRENT STREAK')}
  ${stat(170, 190, longest + 'd', 'LONGEST STREAK')}
  ${stat(306, 190, String(best.count), 'BEST DAY')}
  ${months.join('')}
  ${rects}
  <text x="${W - 196}" y="${H - 24}" font-family="${MONO}" font-size="11" fill="${C.muted}">less</text>
  ${legend}
  <text x="${W - 66}" y="${H - 24}" font-family="${MONO}" font-size="11" fill="${C.muted}">more</text>
  <text x="${GX}" y="${H - 24}" font-family="${MONO}" font-size="11" fill="${C.muted}">${active} active days · updated ${days[days.length - 1].date}</text>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${C.line}"/>
</g>
</svg>`;

await mkdir(OUT.split('/').slice(0, -1).join('/'), { recursive: true });
await writeFile(OUT, svg);
console.log(`activity.svg: ${fmt(total)} contributions, streak ${current}/${longest}, best ${best.count} on ${best.date}`);
