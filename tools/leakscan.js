// Leak scanner for Horizon lessons: do worked examples, scenes or widget presets use the same
// maths as a practice question (or its answer)?  Warn-only: a human decides real leak or false alarm.
//   node tools/leakscan.js horizon/5-2-factorising.html     -> list warnings for some pages
//   node tools/leakscan.js                                   -> every horizon/*.html page with EX data
// check.js calls leakWarns() and prints the results as "warn ... leak" lines (they do not fail a page).
const fs = require('fs'), path = require('path');

// Inline maths, normalised: HTML entities decoded, no spaces or thin spaces, \dfrac/\tfrac -> \frac.
const norm = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&le;/g, '\\le').replace(/&ge;/g, '\\ge').replace(/&minus;/g, '-')
  .replace(/\\[,;:! ]|\s+/g, '').replace(/\\[dt]frac/g, '\\frac');
const MATH = /(?<!\\)\$([^$\n`]{3,90}?)(?<!\\)\$/g;
// A segment is worth checking only if it has 6+ characters besides \commands and a "real" number (not just a power such as ^2).
const hasNumber = s => /\d/.test(s.replace(/\^\{?\d+\}?/g, '').replace(/_\{?\d+\}?/g, ''));
const isWordy = c => /[A-Za-z0-9]/.test(c || '');

function leakWarns(src, max = 20) {
  const cut = src.search(/^EX\.t1\s*=\s*\[/m);
  if (cut < 0) return [];
  // teaching side = page text before EX data; widget code in earlier <script> blocks is blanked (same length, so line numbers stay right)
  const teach = src.slice(0, cut).replace(/<script\b[\s\S]*?<\/script>/g, m => m.replace(/[^\n]/g, ' '));
  const ex = src.slice(cut);
  const lineOf = i => src.slice(0, i).split('\n').length;
  // exercise side: every inline-maths segment (questions, answers, solutions) plus ans:'...' strings
  const exSegs = [];
  for (const m of ex.matchAll(MATH)) exSegs.push({ s: norm(m[1]), at: cut + m.index });
  for (const m of ex.matchAll(/\bans:\s*'([^']{3,60})'/g)) exSegs.push({ s: norm(m[1]), at: cut + m.index });
  const found = (s) => {
    for (const e of exSegs) {
      let i = e.s.indexOf(s);
      while (i >= 0) {   // whole-token match: 'x+1' must not match inside 'x+12'
        if (!isWordy(e.s[i - 1]) && !isWordy(e.s[i + s.length]) && e.s[i - 1] !== '^') return e;
        i = e.s.indexOf(s, i + 1);
      }
    }
    return null;
  };
  const out = [], seen = new Set();
  const add = (kind, raw, at) => {
    const s = norm(raw);
    if (s.replace(/\\[A-Za-z]+/g, '').length < 6 || !hasNumber(s) || seen.has(s)) return;   // skip short bits such as \tfrac34, x+y=6
    const e = found(s); if (!e) return;
    seen.add(s); out.push(`line ${lineOf(at)} ${kind} ${JSON.stringify(raw.slice(0, 50))} also in a question/answer at line ${lineOf(e.at)}`);
  };
  for (const m of teach.matchAll(MATH)) add('maths', m[1], m.index);
  // widget presets: string arguments of fooSet('...') buttons and value="..." of text inputs
  for (const m of teach.matchAll(/onclick="\w+Set\(([^)]*)\)"/g)) {
    for (const q of m[1].matchAll(/'([^']+)'/g)) add('preset', q[1], m.index);
    const nums = [...m[1].matchAll(/-?\d+(?:\.\d+)?/g)].map(x => x[0]);
    if (!m[1].includes("'") && nums.length >= 2 && nums.every(x => x.replace('-', '').length >= 2)) {   // numeric presets such as nsSet(23,27)
      const e = exSegs.find(e => nums.every(x => new RegExp(`(^|[^\\d.])${x.replace('-', '\\-')}(?![\\d.])`).test(e.s)));
      if (e && !seen.has(m[1])) { seen.add(m[1]); out.push(`line ${lineOf(m.index)} preset ${JSON.stringify(m[1])} also in a question/answer at line ${lineOf(e.at)}`); }
    }
  }
  for (const m of teach.matchAll(/<input type="text"[^>]*\svalue="([^"]+)"/g)) add('preset', m[1], m.index);
  out.sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5)));
  return out.length > max ? [...out.slice(0, max), `... and ${out.length - max} more (node tools/leakscan.js <page>)`] : out;
}

if (require.main === module) {
  const ROOT = path.resolve(__dirname, '..');
  const args = process.argv.slice(2);
  const pages = args.length ? args : fs.readdirSync(path.join(ROOT, 'horizon')).filter(n => n.endsWith('.html')).map(n => 'horizon/' + n).sort();
  let total = 0;
  for (const p of pages) {
    const w = leakWarns(fs.readFileSync(path.resolve(ROOT, p), 'utf8'), Infinity);
    if (!w.length) continue;
    total += w.length; console.log(`${p}  (${w.length})`); w.forEach(x => console.log('  warn leak ' + x));
  }
  console.log(`\n${total} possible leak(s). Check each one: a real leak -> new example numbers; a false alarm -> say so in the report.`);
}
module.exports = { leakWarns };
