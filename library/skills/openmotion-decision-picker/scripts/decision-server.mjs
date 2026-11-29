#!/usr/bin/env node
// Local decision picker. Serves .agent-output/decisions/*.json on 127.0.0.1 and
// writes the user's pick to .agent-output/decisions/<id>.choice.json.
// Node.js 18+, no dependencies. Run from the project root.
import { createServer } from 'node:http';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT || 5090);
const ROOT = path.resolve(process.env.AGENT_OUTPUT || '.agent-output');
const DECISIONS = path.join(ROOT, 'decisions');
const ID = /^[A-Za-z0-9_-]+$/;
const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const hostOk = h => h === `localhost:${PORT}` || h === `127.0.0.1:${PORT}`;

async function listDecisions() {
  const names = await readdir(DECISIONS).catch(() => []);
  const out = [];
  for (const n of names.filter(n => n.endsWith('.json') && !n.endsWith('.choice.json'))) {
    try {
      const d = JSON.parse(await readFile(path.join(DECISIONS, n), 'utf8'));
      if (!ID.test(d.id || '') || !Array.isArray(d.options)) continue;
      // A missing, half-written or hand-edited choice file must not hide the decision.
      let choice = null;
      try { choice = JSON.parse(await readFile(path.join(DECISIONS, d.id + '.choice.json'), 'utf8')); } catch { /* no usable choice yet */ }
      out.push({ d, choice });
    } catch { /* skip malformed files */ }
  }
  return out.sort((a, b) => String(b.d.created).localeCompare(String(a.d.created)));
}

function page(items) {
  const option = (d, choice, o) => `<form method="post" action="/choose" class="card${o.recommended ? ' rec' : ''}">
      <input type="hidden" name="id" value="${esc(d.id)}"><input type="hidden" name="optionId" value="${esc(o.id)}">
      ${o.image ? `<img src="/img/${encodeURI(o.image)}" alt="">` : ''}
      <h3>${esc(o.label)}${o.recommended ? ' (recommended)' : ''}</h3><p>${esc(o.summary)}</p>
      <ul>${(o.pros || []).map(p => `<li>+ ${esc(p)}</li>`).join('')}${(o.cons || []).map(p => `<li>- ${esc(p)}</li>`).join('')}</ul>
      <input name="note" placeholder="Optional note"><button${choice && choice.optionId === o.id ? ' disabled' : ''}>Choose this</button></form>`;
  const cards = items.map(({ d, choice }) => `<section><h2>${esc(d.title || d.id)}</h2><p>${esc(d.question)}</p>
    ${choice ? `<p class="ok">Chosen: ${esc(choice.optionId)}</p>` : ''}
    <div class="grid">${d.options.map(o => option(d, choice, o)).join('')}</div></section>`).join('');
  return `<!doctype html><meta charset="utf-8"><title>Decisions</title><style>
body{font:15px system-ui;margin:24px;max-width:1100px}.grid{display:flex;gap:16px;flex-wrap:wrap}.card{border:1px solid #8884;border-radius:8px;padding:12px;width:320px}
.rec{border-color:#2a7}.card img{max-width:100%;border-radius:4px}.ok{color:#2a7}ul{padding-left:16px}input,button{margin-top:6px;width:100%}</style>
<h1>Decisions</h1>${cards || '<p>No decisions yet. Write .agent-output/decisions/&lt;id&gt;.json.</p>'}`;
}

const server = createServer(async (req, res) => {
  const send = (code, body, type = 'text/html; charset=utf-8') => {
    res.writeHead(code, { 'content-type': type, 'x-content-type-options': 'nosniff' });
    res.end(body);
  };
  try {
    if (!hostOk(req.headers.host || '')) return send(403, 'Forbidden', 'text/plain');
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET' && url.pathname === '/') return send(200, page(await listDecisions()));
    if (req.method === 'GET' && url.pathname.startsWith('/img/')) {
      const file = path.resolve(ROOT, decodeURIComponent(url.pathname.slice(5)));
      const top = path.relative(ROOT, file).split(path.sep)[0];
      const type = TYPES[path.extname(file).toLowerCase()];
      if (file.startsWith(ROOT + path.sep) && ['concepts', 'decisions'].includes(top) && type) {
        return send(200, await readFile(file), type);
      }
      return send(404, 'Not found', 'text/plain');
    }
    if (req.method === 'POST' && url.pathname === '/choose') {
      const origin = req.headers.origin;
      if (origin && !hostOk(new URL(origin).host)) return send(403, 'Forbidden', 'text/plain');
      let raw = '';
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 10000) return send(413, 'Too large', 'text/plain');
      }
      const form = new URLSearchParams(raw);
      const found = (await listDecisions()).find(x => x.d.id === form.get('id'));
      const opt = found?.d.options.find(o => o.id === form.get('optionId'));
      if (!opt) return send(400, 'Unknown decision or option', 'text/plain');
      await mkdir(DECISIONS, { recursive: true });
      const choice = { optionId: opt.id, note: (form.get('note') || '').slice(0, 500), chosenAt: new Date().toISOString() };
      await writeFile(path.join(DECISIONS, found.d.id + '.choice.json'), JSON.stringify(choice, null, 2));
      res.writeHead(303, { location: '/' });
      return res.end();
    }
    send(404, 'Not found', 'text/plain');
  } catch {
    send(500, 'Server error', 'text/plain');
  }
});

server.listen(PORT, '127.0.0.1', () => console.log(`Decision picker: http://localhost:${PORT}/`));
