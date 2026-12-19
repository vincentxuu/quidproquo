#!/usr/bin/env node
// coding-cli-radar — scan installed coding CLIs, diff snapshots, optionally capture prompt/tool metadata.
// Manual trigger only. No scheduling. Snapshots live outside the repo (default ~/.local/share/coding-cli-radar).

import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import http from 'node:http';

const HOME = homedir();
const RADAR_HOME = process.env.CODING_CLI_RADAR_HOME || path.join(HOME, '.local', 'share', 'coding-cli-radar');
const SNAPSHOT_DIR = path.join(RADAR_HOME, 'snapshots');
const DEEP_DIR = path.join(RADAR_HOME, 'deep');

const CLIS = [
  { id: 'claude', bin: 'claude', npm: '@anthropic-ai/claude-code', dirs: ['.claude', '.local/share/claude'], auth: ['.claude.json'], deep: 'claude' },
  { id: 'codex', bin: 'codex', npm: '@openai/codex', dirs: ['.codex'], auth: ['.codex/auth.json'] },
  { id: 'omp', bin: 'omp', npm: '@oh-my-pi/pi-coding-agent', dirs: ['.omp'], auth: ['.omp/credential-key.lock'] },
  { id: 'opencode', bin: 'opencode', npm: '@opencode/cli', dirs: ['.local/share/opencode', '.config/opencode'], auth: ['.local/share/opencode/auth.json'] },
  { id: 'grok', bin: 'grok', dirs: ['.grok'], auth: ['.grok/auth.json'], deep: 'grok' },
  { id: 'muse', bin: 'muse', dirs: ['.config/muse', '.muse'], auth: ['.config/muse/auth.json'] },
  { id: 'pi', bin: 'pi', npm: '@earendil-works/pi-coding-agent', dirs: ['.pi'] },
  { id: 'agy', bin: 'agy', dirs: ['.gemini/antigravity', '.gemini/antigravity-cli'], auth: ['.gemini/antigravity/user_settings.pb'], deep: 'agy' },
  { id: 'gemini', bin: 'gemini', dirs: ['.gemini'] },
];

function resolveBin(bin) {
  try {
    const out = execFileSync('/bin/zsh', ['-lc', `command -v ${JSON.stringify(bin)}`], { encoding: 'utf8', timeout: 5000 }).trim();
    return out || null;
  } catch {
    return null;
  }
}

function runVersion(bin) {
  try {
    const out = execFileSync(bin, ['--version'], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'pipe'] });
    const line = (out.split('\n').find(l => l.trim()) || out).trim();
    return line.slice(0, 120);
  } catch (e) {
    return String(e.stdout || e.message || '').trim().split('\n')[0].slice(0, 120) || null;
  }
}

function installMethod(binPath) {
  try {
    const real = realpathSync(binPath);
    if (real.includes('/lib/node_modules/')) return 'npm';
    if (real.includes('/Cellar/') || real.includes('/Caskroom/')) return 'brew';
    if (real.includes('/.bun/')) return 'bun';
    if (real.includes('/.local/share/uv/')) return 'uv';
    return 'native';
  } catch {
    return 'unknown';
  }
}

function dirInfo(rel) {
  const p = path.join(HOME, rel);
  if (!existsSync(p)) return null;
  let sizeKB = null;
  try {
    const out = execFileSync('/usr/bin/du', ['-sk', p], { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'ignore'] });
    sizeKB = Number(out.split(/\s+/)[0]) || null;
  } catch {}
  let lastModified = null;
  try { lastModified = statSync(p).mtime.toISOString(); } catch {}
  return { path: '~/' + rel, sizeMB: sizeKB == null ? null : Math.round(sizeKB / 1024), lastModified };
}

function npmLatest(pkg) {
  try {
    return execFileSync('npm', ['view', pkg, 'version'], { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null;
  } catch {
    return null;
  }
}

function nowDate() { return new Date().toISOString().slice(0, 10); }

function cmdScan() {
  const snapshot = { date: nowDate(), generatedAt: new Date().toISOString(), host: process.platform + '-' + process.arch, clis: [] };
  for (const def of CLIS) {
    const bin = resolveBin(def.bin);
    const entry = { id: def.id, installed: Boolean(bin), path: bin, version: null, latest: null, updateAvailable: null, installMethod: null, auth: null, dirs: [] };
    if (bin) {
      entry.version = runVersion(bin);
      entry.installMethod = installMethod(bin);
    }
    if (def.npm) {
      entry.latest = npmLatest(def.npm);
      if (entry.latest && entry.version) {
        const semver = (s) => { const m = String(s).match(/v?(\d+)\.(\d+)\.(\d+)/); return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null; };
        const v = semver(entry.version), l = semver(entry.latest);
        entry.updateAvailable = v && l ? (l[0] > v[0] || (l[0] === v[0] && (l[1] > v[1] || (l[1] === v[1] && l[2] > v[2])))) : null;
      }
    }
    if (def.auth) entry.auth = def.auth.some(rel => existsSync(path.join(HOME, rel)));
    entry.dirs = (def.dirs || []).map(dirInfo).filter(Boolean);
    snapshot.clis.push(entry);
  }
  mkdirSync(SNAPSHOT_DIR, { recursive: true });
  let file = path.join(SNAPSHOT_DIR, `${snapshot.date}.json`);
  if (existsSync(file)) file = path.join(SNAPSHOT_DIR, `${snapshot.date}-${Date.now()}.json`);
  writeFileSync(file, JSON.stringify(snapshot, null, 2) + '\n');
  console.log(`snapshot: ${file}`);
  for (const c of snapshot.clis) {
    if (!c.installed) continue;
    const flags = [c.version || '?', c.latest ? `latest ${c.latest}` : null, c.updateAvailable === true ? 'UPDATE' : null, c.installMethod, c.auth === true ? 'authed' : c.auth === false ? 'no-auth' : null].filter(Boolean);
    console.log(`- ${c.id.padEnd(9)} ${flags.join(' | ')}`);
  }
  console.log('\nnext: node radar.mjs diff');
}

function listSnapshots() {
  if (!existsSync(SNAPSHOT_DIR)) return [];
  return readdirSync(SNAPSHOT_DIR).filter(f => f.endsWith('.json')).sort().map(f => path.join(SNAPSHOT_DIR, f));
}

function cmdDiff() {
  const snaps = listSnapshots();
  if (snaps.length < 2) {
    console.log(snaps.length === 0 ? 'no snapshots yet — run: node radar.mjs scan' : 'only one snapshot (baseline). run scan again later.');
    if (snaps.length === 1) console.log(`baseline: ${path.basename(snaps[0])}`);
    return;
  }
  const prev = JSON.parse(readFileSync(snaps[snaps.length - 2], 'utf8'));
  const cur = JSON.parse(readFileSync(snaps[snaps.length - 1], 'utf8'));
  const pm = new Map(prev.clis.map(c => [c.id, c]));
  const cm = new Map(cur.clis.map(c => [c.id, c]));
  console.log(`diff ${path.basename(snaps[snaps.length - 2])} -> ${path.basename(snaps[snaps.length - 1])}`);
  let changes = 0;
  for (const [id, c] of cm) {
    const p = pm.get(id);
    if (!p) { if (c.installed) { console.log(`+ ${id}: newly installed (${c.version})`); changes++; } continue; }
    if (!p.installed && c.installed) { console.log(`+ ${id}: installed (${c.version})`); changes++; continue; }
    if (p.installed && !c.installed) { console.log(`- ${id}: removed`); changes++; continue; }
    if (!c.installed) continue;
    if (p.version !== c.version) { console.log(`~ ${id}: version ${p.version} -> ${c.version}`); changes++; }
    if (p.latest !== c.latest) { console.log(`~ ${id}: latest ${p.latest} -> ${c.latest}`); changes++; }
    if (p.auth !== c.auth) { console.log(`~ ${id}: auth ${p.auth} -> ${c.auth}`); changes++; }
    if (p.path !== c.path) { console.log(`~ ${id}: path ${p.path} -> ${c.path}`); changes++; }
    const pd = new Map((p.dirs || []).map(d => [d.path, d]));
    for (const d of c.dirs || []) {
      const old = pd.get(d.path);
      if (old && old.sizeMB != null && d.sizeMB != null && Math.abs(d.sizeMB - old.sizeMB) >= Math.max(50, Math.round(old.sizeMB * 0.25))) {
        console.log(`~ ${id}: ${d.path} size ${old.sizeMB}MB -> ${d.sizeMB}MB`); changes++;
      }
    }
  }
  for (const [id, p] of pm) if (p.installed && !cm.has(id)) { console.log(`- ${id}: removed`); changes++; }
  if (changes === 0) console.log('no changes');
}

// ---------- deep capture ----------

function parseSummary(cli, body) {
  const j = JSON.parse(body.toString('utf8'));
  if (cli === 'claude') {
    const sys = Array.isArray(j.system) ? j.system.map(b => b.text || '').join('\n\n') : String(j.system || '');
    const tools = (j.tools || []).map(t => ({ name: t.name, descChars: (t.description || '').length, params: Object.keys(t.input_schema?.properties || {}) }));
    return { model: j.model || null, promptChars: sys.length, promptSha256: sha(sys), tools, toolsHash: sha(JSON.stringify(tools)), _prompt: sys };
  }
  if (cli === 'grok') {
    const sysItems = (j.input || []).filter(i => i.role === 'system' || i.role === 'developer');
    const sys = sysItems.map(i => typeof i.content === 'string' ? i.content : JSON.stringify(i.content)).join('\n');
    const tools = (j.tools || []).map(t => ({ name: t.name || t.type, descChars: 0, params: [] }));
    return { model: j.model || null, promptChars: sys.length, promptSha256: sha(sys), tools, toolsHash: sha(JSON.stringify(tools)), _prompt: sys };
  }
  if (cli === 'agy') {
    const si = j.systemInstruction || {};
    const parts = si.parts || [];
    const sys = parts.map(p => p.text || '').join('\n');
    const tools = [];
    for (const t of j.tools || []) for (const f of t.functionDeclarations || []) tools.push({ name: f.name, descChars: (f.description || '').length, params: Object.keys(f.parameters?.properties || {}) });
    return { model: null, promptChars: sys.length, promptSha256: sha(sys), tools, toolsHash: sha(JSON.stringify(tools)), _prompt: sys };
  }
  throw new Error('unknown cli');
}

function sha(s) { return createHash('sha256').update(s).digest('hex').slice(0, 16); }

function captureOne(cli, keepPrompt) {
  return new Promise((resolve) => {
    const def = CLIS.find(c => c.id === cli);
    const bin = resolveBin(cli);
    if (!bin) return resolve({ error: `${cli} not installed` });
    let captured = null;
    const server = http.createServer((req, res) => {
      const chunks = [];
      req.on('data', c => chunks.push(c));
      req.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (req.method === 'POST' && buf.length > 5000 && !captured) {
          captured = buf;
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end('{"error":{"message":"capture-only","type":"authentication_error"}}');
          return;
        }
        if (req.method === 'GET' && req.url.includes('models')) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ object: 'list', data: [{ id: 'grok-4.5' }, { id: 'muse-spark-1.2' }, { id: 'grok-4.5-fast' }] }));
          return;
        }
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end('{"error":{"message":"capture-only","type":"authentication_error"}}');
      });
    });
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      const base = `http://127.0.0.1:${port}`;
      const env = { ...process.env };
      let args;
      if (cli === 'claude') {
        Object.assign(env, { ANTHROPIC_API_KEY: 'sk-ant-capture-dummy', ANTHROPIC_BASE_URL: base });
        args = ['-p', 'hi', '--max-turns', '1'];
      } else if (cli === 'grok') {
        Object.assign(env, { GROK_AGENT_HOST_MODEL_ENDPOINT: base, GROK_AGENT_HOST_MODEL_ENDPOINT_KEY: 'sk-capture-dummy', GROK_AGENT_HOST_INITIAL_MODEL: 'grok-4.5' });
        args = ['-p', 'hi'];
      } else if (cli === 'agy') {
        Object.assign(env, { AGY_LLM_GATEWAY_URL: base, AGY_LLM_GATEWAY_PROXY_URL: base, GOOGLE_GEMINI_BASE_URL: base });
        args = ['--print', 'hi'];
      }
      const child = spawn(bin, args, { env, stdio: ['ignore', 'ignore', 'ignore'], detached: false });
      let finished = false;
      const done = (result) => {
        if (finished) return; finished = true;
        try { child.kill('SIGKILL'); } catch {}
        try { server.close(); } catch {}
        resolve(result);
      };
      const timer = setTimeout(() => done({ error: 'timeout without capture' }), 25000);
      const poll = setInterval(() => {
        if (captured) {
          clearTimeout(timer); clearInterval(poll);
          try {
            const summary = parseSummary(cli, captured);
            const prompt = summary._prompt; delete summary._prompt;
            summary.cli = cli;
            summary.capturedAt = new Date().toISOString();
            summary.bytes = captured.length;
            mkdirSync(DEEP_DIR, { recursive: true });
            const prevFile = path.join(DEEP_DIR, `${cli}.json`);
            if (existsSync(prevFile)) {
              try {
                const prev = JSON.parse(readFileSync(prevFile, 'utf8'));
                summary.changed = {
                  prompt: prev.promptSha256 !== summary.promptSha256,
                  tools: prev.toolsHash !== summary.toolsHash,
                  addedTools: summary.tools.map(t => t.name).filter(n => !(prev.tools || []).some(x => x.name === n)),
                  removedTools: (prev.tools || []).map(t => t.name).filter(n => !summary.tools.some(x => x.name === n)),
                };
              } catch {}
            }
            writeFileSync(prevFile, JSON.stringify(summary, null, 2) + '\n');
            if (keepPrompt) writeFileSync(path.join(DEEP_DIR, `${cli}-prompt.md`), prompt);
            done({ ok: true, summary });
          } catch (e) { done({ error: 'parse failed: ' + e.message }); }
        }
      }, 200);
      child.on('exit', () => { setTimeout(() => { clearTimeout(timer); clearInterval(poll); if (!captured) done({ error: 'process exited before capture' }); }, 200); });
    });
  });
}

async function cmdDeep(argv) {
  const keepPrompt = argv.includes('--keep-prompt');
  const targets = argv.filter(a => !a.startsWith('--'));
  const list = targets.length ? targets : CLIS.filter(c => c.deep).map(c => c.id);
  for (const cli of list) {
    if (!CLIS.find(c => c.id === cli)?.deep) { console.log(`- ${cli}: no deep capture support`); continue; }
    const r = await captureOne(cli, keepPrompt);
    if (r.error) { console.log(`- ${cli}: ${r.error}`); continue; }
    const s = r.summary;
    console.log(`- ${cli}: model=${s.model || '?'} prompt=${s.promptChars}c sha=${s.promptSha256} tools=${s.tools.length} (${s.tools.map(t => t.name).slice(0, 8).join(', ')}${s.tools.length > 8 ? ', …' : ''})`);
    if (s.changed) console.log(`  changed vs last capture: prompt=${s.changed.prompt} tools=${s.changed.tools}` + (s.changed.addedTools.length ? ` added=[${s.changed.addedTools.join(',')}]` : '') + (s.changed.removedTools.length ? ` removed=[${s.changed.removedTools.join(',')}]` : ''));
  }
  console.log(`\nsaved under ${DEEP_DIR}`);
}

const [, , cmd, ...rest] = process.argv;
if (cmd === 'scan') cmdScan();
else if (cmd === 'diff') cmdDiff();
else if (cmd === 'deep') await cmdDeep(rest);
else {
  console.log('Usage: node radar.mjs <scan|diff|deep [cli...] [--keep-prompt]>');
  process.exit(1);
}
