// juega ABISMO de punta a punta sin sonido y sin ventana. uso: node tools/bot.mjs [prefijo] [torpe] [movil]
import { createRequire } from 'module'; import { execSync } from 'child_process'; import http from 'http'; import fs from 'fs'; import path from 'path';
const req = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js')); const { chromium } = req('playwright-core');
setTimeout(() => { console.log('TOPE 55 s'); process.exit(1); }, 55000);
const [pre = 'a', ...fl] = process.argv.slice(2), clumsy = fl.includes('torpe'), movil = fl.includes('movil'), lento = fl.includes('lento'), desde = (fl.find(f => f.startsWith('desde=')) || '').slice(6);
const MT = { '.html': 'text/html', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = '.' + decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MT[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0);
await new Promise(r => srv.on('listening', r));
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const pg = await br.newPage({ viewport: movil ? { width: 390, height: 844 } : { width: 1280, height: 720 } });
const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
await pg.addInitScript(() => { window.__q = []; window.requestAnimationFrame = f => { __q.push(f); return __q.length; }; window.__now = performance.now(); window.__frame = (ms = 50) => { __now += ms; const q = __q; __q = []; for (const f of q) f(__now); }; });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?hq${desde ? '&desde=' + desde : ''}`);
await pg.waitForFunction(() => window.ABISMO, null, { timeout: 40000, polling: 200 });
await pg.evaluate(() => { window.__iv = setInterval(() => __frame(16), 30); });
await pg.evaluate(() => document.getElementById('start').click()); await pg.waitForFunction(() => Object.keys(ABISMO.AU.vob).length >= Object.keys(ABISMO.VO).length, null, { timeout: 12000, polling: 200 }).catch(() => errs.push('faltan voces'));
await pg.evaluate(() => { clearInterval(__iv); if (ABISMO.state !== 'play') ABISMO.skip(); });
const say = m => console.log(m); let phase = '', t0 = 0, shots = 0, prevDeaths = 0;
for (let k = 0; k < 900; k++) {
  const s = await pg.evaluate(({ clumsy, lento, k }) => {
    const A = ABISMO, key = (c, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: c }));
    window.__m ||= { walk: 0, act: 0, idle: 0, r: 0, n: 0 };
    for (let i = 0; i < 20; i++) {
      const G = A.G, P = A.P, g = A.state === 'play' ? A.guide() : null; let w = false, a = false, run = false, c = A.cand;
      if (G.force && G.force.kneel) a = A.BODY.st === 'knees' && A.BODY.br < (clumsy && A.BODY.miss < 2 ? .4 : .8);
      if (G.force && G.force.breath) a = !clumsy && A.KW.w >= 0 && A.KW.w < 1.7;
      if (A.bot) { const b = A.bot(); if (b) { a = !!b.act; w = !!b.walk; if (b.yaw !== undefined) P.yaw = b.yaw; if (b.keys) for (const q in b.keys) key(q, b.keys[q]); } }
      if (A.state === 'wake') a = !!G.force;
      if (g && !G.force) {
        const near = Math.hypot(g.x - P.x, g.z - P.z) < 1.35, dx = (near ? (g.mx ?? g.x) : g.wx) - P.x, dz = g.z - P.z;
        P.yaw = Math.atan2(-dx, -dz); const fx = (g.mx ?? g.x) - P.x; if (near) P.pitch = Math.atan2((g.y ?? 1.2) - P.y, Math.hypot(fx, dz)); else P.pitch = 0;
        w = !near || !c; run = !!g.urgent;
        const ok = c && ['prime', 'gen', 'listen', 'o2', 'wheel7', 'phones', 'open7', 'air7', 'lk0', 'lk1', 'lk2', 'ballast', 'pod'].includes(c.id);
        if (ok) { if (c.timing) a = c.prog < (clumsy && G.fails < 2 ? .4 : (c.win[0] + c.win[1]) / 2 - .02); else if (c.mash) a = i % 4 < 2; else a = !(clumsy && c.id === 'wheel7' && k % 5 === 0); w = false; if (c.id === 'wheel7' && A.H3.slip) a = A.H3.rel && k % 2 === 0; }
        if (lento && !g.urgent && (k % 4 < 2)) { w = false; a = false; }
      }
      if (A.HN.on) { let d = A.HN.tg[A.HN.i] - A.HN.a; d = Math.atan2(Math.sin(d), Math.cos(d)); key('KeyD', d > .08); key('KeyA', d < -.08); } else { key('KeyD', false); key('KeyA', false); }
      if (A.state === 'play' && !G.light && G.lampTry >= 0 && i === 0) key('KeyF', true);
      key('KeyW', w); key('ShiftLeft', run); if (a !== A.held.act) key('KeyE', a);
      if (A.state === 'play') { __m.n++; if (w) __m.walk++; else if (a || A.HN.on) __m.act++; else __m.idle++; }
      i % 20 === 19 ? __frame(50) : A.sim(1, .05);
      if (A.state === 'dead') { window.__d = (window.__d || 0) + 1; document.getElementById('retry').click(); }
    }
    const G = A.G; return { T: A.T, st: A.state, ph: [G.woke && 'despertar', G.prime && 'cebado', G.energy && 'energia', G.walk && 'golpes', G.listened && 'oreja', G.oxygen && 'oxigeno', G.h03 && '03:' + G.h03, G.sonar && 'sonar', G.reveal && 'confesion', G.c7open && 'siete', G.air && 'inundacion', G.ballast && 'subida', G.surfaced && 'superficie', G.demo].filter(Boolean).pop(), d: window.__d || 0, m: { ...__m }, o2: Math.round(G.o2), oy: A.KW.heard, n: +A.BODY.n.toFixed(2), kn: A.BODY.st, lk: A.LK.open(), z: +A.P.z.toFixed(1), x: +A.P.x.toFixed(1), b: A.G.body, f: G.force && G.force.label, c: A.cand && A.cand.id };
  }, { clumsy, lento, k });
  if (s.ph !== phase || s.d !== prevDeaths || k % 60 === 59) { say(`${s.T.toFixed(0)}s ${s.st} ${s.ph} o2=${s.o2} z=${s.z} x=${s.x} muertes=${s.d} camina=${s.m.walk} actua=${s.m.act} espera=${s.m.idle} oido=${s.oy} nervios=${s.n} ${s.kn} fugas=${s.lk} ${s.f || ''} ${s.c || ''}`); phase = s.ph; prevDeaths = s.d; }
  if (k % 16 === 0 && shots < 60) await pg.screenshot({ path: `insumos/shots/${pre}-${String(shots++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 60 });
  await pg.waitForTimeout(5);
  if (['rescue', 'sign', 'ending'].includes(s.st) || fl.includes('hasta=' + s.ph)) { say('FIN ' + s.T.toFixed(0) + 's ' + s.st + ' ' + JSON.stringify(s.m)); break; }
}
console.log('errores:', [...new Set(errs)].slice(0, 6)); process.exit(0);
