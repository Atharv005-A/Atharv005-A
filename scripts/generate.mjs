// Generates the animated profile SVGs: header panel, 3D contribution city, fish tank.
// Usage: node scripts/generate.mjs [--demo] [--out assets]
// Needs GH_TOKEN (GitHub token) unless --demo is passed (uses fake data, for local preview only).
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const demo = args.includes('--demo');
const outDir = args.includes('--out') ? args[args.indexOf('--out') + 1] : 'assets';
const USER = process.env.GH_USER || 'Atharv005-A';
const NAME = 'Atharv Pawar';
const TAGLINE = 'Developer / building AI-powered full-stack apps / MCA student';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const fmt = (n) => n.toLocaleString('en-US');
const MONO = "SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace";
const SANS = "'Segoe UI', Helvetica, Arial, sans-serif";

// ---------- data ----------
async function fetchCalendar() {
  const token = process.env.GH_TOKEN;
  if (!token) throw new Error('GH_TOKEN is not set');
  const to = new Date();
  const from = new Date(to.getTime() - 365 * 86400000);
  const query = `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-alive' },
    body: JSON.stringify({ query, variables: { login: USER, from: from.toISOString(), to: to.toISOString() } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error('GraphQL error: ' + JSON.stringify(json.errors || res.status));
  return json.data.user.contributionsCollection.contributionCalendar.weeks.map((w) => {
    const col = new Array(7).fill(null);
    for (const d of w.contributionDays) col[d.weekday] = d.contributionCount;
    return col;
  });
}

function demoCalendar() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const weeks = [];
  for (let w = 0; w < 53; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      if (w === 52 && d > 2) { col.push(null); continue; }
      const busy = w > 18 && w % 9 !== 4 ? 0.62 : 0.3;
      col.push(rnd() < busy ? Math.floor(rnd() * rnd() * 14) + 1 : 0);
    }
    weeks.push(col);
  }
  return weeks;
}

function stats(weeks) {
  const flat = weeks.flat().filter((v) => v !== null);
  const total = flat.reduce((a, b) => a + b, 0);
  const active = flat.filter((v) => v > 0).length;
  let longest = 0, run = 0;
  for (const v of flat) { run = v > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  let current = 0;
  for (let i = flat.length - 1; i >= 0; i--) {
    if (flat[i] > 0) current++;
    else if (i === flat.length - 1) continue; // today may not have commits yet
    else break;
  }
  return { total, active, empty: flat.length - active, longest, current, max: Math.max(1, ...flat) };
}

// ---------- header ----------
function headerSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="230" viewBox="0 0 900 230" role="img" aria-label="${esc(NAME)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1020"/><stop offset="0.55" stop-color="#1c1244"/><stop offset="1" stop-color="#0c2a33"/></linearGradient>
    <radialGradient id="g1" cx="0.8" cy="0.9" r="0.6"><stop offset="0" stop-color="#2ea043" stop-opacity="0.55"/><stop offset="1" stop-color="#2ea043" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0.25" cy="0.1" r="0.6"><stop offset="0" stop-color="#7c3aed" stop-opacity="0.5"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="900" height="230" rx="14" fill="url(#bg)"/>
  <rect width="900" height="230" rx="14" fill="url(#g1)"/>
  <rect width="900" height="230" rx="14" fill="url(#g2)"/>
  <rect x="0.5" y="0.5" width="899" height="229" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>
  <text x="36" y="46" font-family="${MONO}" font-size="15" fill="#8aa0c8">~ $ whoami<tspan fill="#36BCF7"><animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/> ▌</tspan></text>
  <text x="36" y="110" font-family="${SANS}" font-size="52" font-weight="800" fill="#ffffff">${esc(NAME)}</text>
  <text x="36" y="148" font-family="${SANS}" font-size="18" fill="#c3cde6">${esc(TAGLINE)}</text>
  <g font-family="${MONO}" font-size="13">
    <rect x="36" y="172" width="${USER.length * 8 + 40}" height="30" rx="15" fill="#36BCF7"/>
    <text x="56" y="192" fill="#06121f" font-weight="700">@${esc(USER)}</text>
    <rect x="${36 + USER.length * 8 + 54}" y="172" width="190" height="30" rx="15" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.18"/>
    <circle cx="${36 + USER.length * 8 + 74}" cy="187" r="4" fill="#39d353"><animate attributeName="opacity" values="1;0.25;1" dur="2s" repeatCount="indefinite"/></circle>
    <text x="${36 + USER.length * 8 + 86}" y="192" fill="#c3cde6">shipping in public</text>
  </g>
  <g transform="translate(822 52)"><circle r="20" fill="#39d353"/><text y="6" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="800" fill="#06121f">&lt;/&gt;</text></g>
</svg>`;
}

// ---------- 3D contribution city ----------
function hsl(h, s, l) { return `hsl(${((h % 360) + 360) % 360} ${s}% ${l}%)`; }

function citySvg(weeks, st) {
  const W = 900, H = 560, cw = 13, ch = 6.5, ox = 138, oy = 150, maxH = 80, s = 0.82;
  let bars = '';
  const cells = [];
  weeks.forEach((col, i) => col.forEach((v, j) => { if (v !== null) cells.push({ i, j, v }); }));
  cells.sort((a, b) => a.i + a.j - (b.i + b.j) || a.j - b.j);
  for (const { i, j, v } of cells) {
    const cx = ox + (i - j) * cw, cy = oy + (i + j) * ch + ch;
    const top = [[cx, cy - ch * s], [cx + cw * s, cy], [cx, cy + ch * s], [cx - cw * s, cy]];
    if (v === 0) {
      bars += `<polygon points="${top.map((p) => p.join(',')).join(' ')}" fill="#1a2138" opacity="0.7"/>`;
      continue;
    }
    const r = v / st.max;
    const h = 7 + r * maxH;
    const hue = 150 - 180 * r;
    const up = (p) => [p[0], p[1] - h];
    const t = top.map(up);
    bars += `<g>` +
      `<polygon points="${[top[3], top[2], t[2], t[3]].map((p) => p.join(',')).join(' ')}" fill="${hsl(hue, 70, 36)}"/>` +
      `<polygon points="${[top[2], top[1], t[1], t[2]].map((p) => p.join(',')).join(' ')}" fill="${hsl(hue, 70, 26)}"/>` +
      `<polygon points="${t.map((p) => p.join(',')).join(' ')}" fill="${hsl(hue, 82, 60)}"/></g>`;
  }
  const box = (x, label, value) => `<g transform="translate(${x} 34)"><rect width="108" height="54" rx="8" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.12"/><text x="14" y="22" font-family="${MONO}" font-size="11" fill="#8aa0c8">${label}</text><text x="14" y="44" font-family="${SANS}" font-size="20" font-weight="700" fill="#ffffff">${value}</text></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="3D contribution city">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f1d"/><stop offset="1" stop-color="#150f33"/></linearGradient></defs>
  <rect width="${W}" height="${H}" rx="14" fill="url(#bg)"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>
  ${bars}
  ${box(548, 'active days', st.active)}${box(664, 'best streak', st.longest + 'd')}${box(780, 'streak', st.current + 'd')}
  <text x="30" y="40" font-family="${MONO}" font-size="12" fill="#8aa0c8">~/year-in-code</text>
  <text x="30" y="84" font-family="${SANS}" font-size="44" font-weight="800" fill="#ffffff">${fmt(st.total)}</text>
  <text x="30" y="106" font-family="${MONO}" font-size="12" fill="#6c7ca3">contributions in the last 12 months · ${st.active} active days</text>
</svg>`;
}

// ---------- fish tank ----------
function fishSvg(weeks, st) {
  const W = 900, H = 230, cell = 14, gx = (W - weeks.length * cell) / 2, gy = 66;
  const levelColor = (v) => { const r = v / st.max; return r > 0.75 ? '#39d353' : r > 0.5 ? '#26a641' : r > 0.25 ? '#006d32' : '#0e4429'; };
  const pos = (i, j) => [gx + i * cell + cell / 2, gy + j * cell + cell / 2];
  const empties = [];
  let body = '';
  weeks.forEach((col, i) => col.forEach((v, j) => {
    if (v === null) return;
    const [x, y] = pos(i, j);
    if (v > 0) body += `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="${levelColor(v)}"/>`;
    else empties.push({ x, y });
  }));
  const dur = Math.min(60, Math.max(20, Math.round(empties.length * 0.25)));
  // path through every empty day (column by column); each dot fades when the fish arrives
  let total = 0;
  const dists = empties.map((e, k) => { if (k) total += Math.hypot(e.x - empties[k - 1].x, e.y - empties[k - 1].y); return total; });
  empties.forEach((e, k) => {
    const t = total ? 0.02 + 0.93 * (dists[k] / total) : 0.5;
    body += `<circle cx="${e.x}" cy="${e.y}" r="2.2" fill="#3a4568"><animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" keyTimes="0;${t.toFixed(4)};${(t + 0.004).toFixed(4)};0.985;1" values="1;1;0;0;1"/></circle>`;
  });
  const path = empties.length ? 'M' + empties.map((e) => `${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(' L') : 'M0 0';
  const fish = empties.length
    ? `<g><animateMotion dur="${dur}s" repeatCount="indefinite" path="${path}" calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.95;1"/><ellipse cx="0" cy="0" rx="7" ry="4.6" fill="#ff8a3d"/><polygon points="-6,0 -12,-4.5 -12,4.5" fill="#ff6a1a"/><circle cx="3.2" cy="-1" r="1.2" fill="#10141f"/></g>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Fish tank: the fish eats only empty days">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1120"/><stop offset="1" stop-color="#0a1a26"/></linearGradient></defs>
  <rect width="${W}" height="${H}" rx="14" fill="url(#bg)"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>
  <text x="30" y="38" font-family="${MONO}" font-size="12" fill="#8aa0c8">~/fish-tank</text>
  <text x="${W - 30}" y="38" text-anchor="end" font-family="${MONO}" font-size="12" fill="#6c7ca3">the fish only eats empty days. the commits stay.</text>
  ${body}${fish}
  <text x="30" y="206" font-family="${MONO}" font-size="11" fill="#6c7ca3">${st.active} active days · ${fmt(st.total)} contributions · ${st.empty} empty days of fish food</text>
  <text x="${W - 30}" y="206" text-anchor="end" font-family="${MONO}" font-size="11" fill="#6c7ca3">refilled daily</text>
</svg>`;
}

// ---------- main ----------
const weeks = demo ? demoCalendar() : await fetchCalendar();
const st = stats(weeks);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'header.svg'), headerSvg());
fs.writeFileSync(path.join(outDir, 'city.svg'), citySvg(weeks, st));
fs.writeFileSync(path.join(outDir, 'fish.svg'), fishSvg(weeks, st));
console.log(`${demo ? '[demo] ' : ''}wrote header.svg, city.svg, fish.svg to ${outDir} (${st.total} contributions, ${st.active} active days)`);
