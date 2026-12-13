// Smoke test of the app at phone size (390 x 844): serves this folder, opens it in Chromium, and checks the
// self-paced flow: where you are, ticking, a lesson, the tabs, a progress report, and that no dates or career text show up.
// node test/run.js [outdir]   (needs Playwright: npm i -D playwright)
const {chromium} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '..');
const out = process.argv[2] || path.join(os.tmpdir(), 'aier-shots');
fs.mkdirSync(out, {recursive: true});
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname), file = path.join(root, u === '/' ? 'index.html' : u);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, {'content-type': TYPES[path.extname(file)] || 'application/octet-stream'}); res.end(data); });
});
const plan = JSON.parse(fs.readFileSync(path.join(root, 'data/plan.json'), 'utf8'));
const tasks = Object.keys(plan).filter(k => k.startsWith('tasks/'));
const banned = /\b(20[23]\d|placement|semester|visa|resume|recruiter|hours? a week|log hours|swinburne)\b/i;
const why = t => banned.test(t) ? ': ' + t.match(banned)[0] : '';

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 1, hasTouch: true});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errors.push(m.text()));
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

  // 1. first visit: Module 1, nothing done
  await page.goto(base); await page.waitForSelector('#here-node');
  ok(await page.title() === 'AI Engineer Roadmap', 'title');
  ok(/Module 1/.test(await page.textContent('.topbar')), 'top bar starts at Module 1');
  ok(/0%/.test(await page.textContent('.topbar')), 'top bar shows 0% done');
  ok(/Start here/.test(await page.textContent('#here-node')), 'first stop says Start here');
  const rmText = await page.textContent('#main');
  ok(!banned.test(rmText), `roadmap has no dates or career text${why(rmText)}`);
  ok((await page.$$('.banner')).length === 10, '10 unit banners');
  ok(!await overflow(), 'roadmap: no sideways scroll');
  await page.screenshot({path: path.join(out, 'roadmap.png')});

  // 2. tick a lesson in the Module 1 sheet
  await page.click('[data-act="here"]'); await page.waitForSelector('#scrim .sheet');
  ok(/Module 1: /.test(await page.textContent('#sheet-h')), 'the top bar opens the Module 1 sheet');
  const sh = await page.textContent('#scrim');
  ok(!banned.test(sh), `module sheet has no dates or career text${why(sh)}`);
  await page.click('#scrim [data-act="tick"][data-id="w01-1"]'); await page.waitForTimeout(300);
  ok(/1 of 5 lessons done/.test(await page.textContent('#scrim')), 'ticking updates the sheet');
  await page.screenshot({path: path.join(out, 'module-sheet.png')});
  await page.keyboard.press('Escape');

  // 3. finish Module 1 (saved progress) and reload: you are now in Module 2
  await page.evaluate(ids => { const k = 'aier-progress-v1', s = JSON.parse(localStorage.getItem(k) || '{}'); for (const id of ids) s[id] = {status: 'done', doneAt: '2030-01-01', by: 'me'}; localStorage.setItem(k, JSON.stringify(s)); },
    tasks.filter(k => plan[k].weekId === 'w01'));
  await page.reload(); await page.waitForSelector('#here-node');
  ok(/Module 2/.test(await page.textContent('.topbar')), 'after Module 1, the top bar moves to Module 2');
  ok(/You are here/.test(await page.textContent('#here-node')), 'the stop says You are here');

  // 4. a lesson opens and closes
  await page.click('#here-node [data-act="lesson"]'); await page.waitForSelector('#lesson');
  ok(await page.$('#lesson') !== null, 'Start lesson opens the lesson player');
  await page.waitForTimeout(400);
  await page.screenshot({path: path.join(out, 'lesson.png')});
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  ok(await page.$('#lesson') === null, 'Escape closes the lesson');

  // 5. the other tabs
  for (const [hash, want] of [['skills', /proven/], ['projects', /Responsible AI checks/], ['profile', /How to use this roadmap/]]) {
    await page.goto(base + '#' + hash); await page.waitForTimeout(400);
    const t = await page.textContent('#main');
    ok(want.test(t), `${hash} tab renders`);
    ok(!banned.test(t), `${hash} tab has no dates or career text${why(t)}`);
    ok(!await overflow(), `${hash}: no sideways scroll`);
    await page.screenshot({path: path.join(out, `${hash}.png`), fullPage: true});
  }

  // 6. a progress report
  await page.click('[data-act="report"]'); await page.waitForSelector('#slip');
  const rep = await page.textContent('#slip');
  ok(/Progress report: Module 2/.test(rep) && /Overall: 5 of \d+ lessons done/.test(rep), 'a progress report is written');

  // 7. every lesson in the plan has its content
  const missing = await page.evaluate(async ids => { const out = [], files = {}; for (const [id, u] of ids) { files[u] ??= await (await fetch(`lessons/${u}.json`)).json(); if (!files[u][id]) out.push(id); } return out; },
    tasks.map(k => [k.slice(6), plan[k].monthId]));
  ok(!missing.length, `every lesson has content${missing.length ? ': missing ' + missing.join(', ') : ''}`);

  ok(!errors.length, `no console errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  console.log('screenshots in', out);
  await browser.close(); server.close();
})();
