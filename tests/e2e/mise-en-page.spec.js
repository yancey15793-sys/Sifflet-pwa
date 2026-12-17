import { test, expect, boot, homeReady, FAVS } from '../support/fixtures.js';
import { readFileSync } from 'node:fs';

const NAMES = JSON.parse(readFileSync(new URL('../fixtures/noms-espn.json', import.meta.url), 'utf8')); // 228 noms courts ESPN

// dans une ligne de match : aucun débordement, aucun nom coupé au milieu d'un mot
const rowCheck = () => {
  const out = { rows: 0, over: [], split: [] };
  document.querySelectorAll('.crow').forEach(row => {
    if (!row.offsetParent) return; out.rows++;
    if (row.scrollWidth > row.clientWidth + 1) out.over.push(row.textContent.trim().slice(0, 60));
    row.querySelectorAll('.h>span,.a>span').forEach(s => { if (!s.textContent.trim() || s.classList.contains('lg')) return;
      const lh = parseFloat(getComputedStyle(s).lineHeight) || 19.5;
      const words = s.textContent.trim().split(/\s+/).length, lines = Math.round(s.getBoundingClientRect().height / lh);
      if (lines > words) out.split.push(s.textContent.trim());
    });
  });
  return out;
};
// dans les lignes des meilleurs joueurs : aucun élément n'en recouvre un autre
const ldCheck = () => [...document.querySelectorAll('#match .ev.ld')].flatMap(e => {
  const r = [...e.children].map(c => [c, c.getBoundingClientRect()]).filter(([, b]) => b.width && b.height); const bad = [];
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
    const a = r[i][1], b = r[j][1]; const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 1 && h > 1) bad.push(e.textContent.trim().slice(0, 50));
  }
  return bad;
});

for (const width of [320, 390]) {
  test.describe(`iPhone ${width} px`, () => {
    test.use({ viewport: { width, height: 844 } });

    test('accueil : rien ne déborde, aucun nom coupé au milieu d\'un mot', async ({ page }) => {
      await boot(page);
      await homeReady(page);
      // chaque compétition de « Tous les matchs » est ouverte tour à tour (une seule à la fois)
      const r = await page.evaluate(check => {
        const f = new Function('return (' + check + ')')(); const all = { rows: 0, over: [], split: [], wide: 0 };
        const keys = [...document.querySelectorAll('#v-home [data-act="acc"]')].map(b => b.dataset.k);
        for (const k of keys) { UI.open = k; renderHome(); const x = f(); all.rows += x.rows; all.over.push(...x.over); all.split.push(...x.split); all.wide = Math.max(all.wide, document.scrollingElement.scrollWidth); }
        return Object.assign(all, { leagues: keys.length });
      }, rowCheck.toString());
      expect(r.leagues).toBeGreaterThan(2);
      expect(r.wide).toBeLessThanOrEqual(width);
      expect(r.rows).toBeGreaterThan(10);
      expect(r.over, 'lignes qui débordent').toEqual([]);
      expect(r.split, 'noms coupés au milieu d\'un mot').toEqual([]);
    });

    // un match terminé de chaque sport à scores longs : NBA (3 chiffres) et NFL (valeurs longues des meilleurs joueurs)
    for (const [lk, off] of [['nba', -1], ['nfl', -4]]) {
      test(`centre de match ${lk.toUpperCase()} : en-tête et meilleurs joueurs à leur place`, async ({ page }) => {
        // Défaut connu, trouvé par ces tests le 17 décembre 2026 : l'en-tête du centre de match est trop serré.
        // À 320 px, les scores (même à deux chiffres en NFL) passent sur les logos et les noms touchent le bord ;
        // à 390 px, les scores NBA à trois chiffres collent aux logos, qui sortent de leur colonne.
        // test.fail : ces cas doivent échouer tant que l'en-tête n'est pas corrigé. Une fois corrigé, Playwright
        // signalera qu'ils passent : il faudra alors retirer cette ligne.
        test.fail(width === 320 || lk === 'nba', 'Défaut connu : en-tête du centre de match trop serré (scores Anton sur les logos)');
        await boot(page, { store: { onboarded: true, fav: FAVS, spoiler: {} } }); // scores visibles
        await homeReady(page);
        const id = await page.evaluate(async ([lk, off]) => { const d = await loadDay(ymd(dayOf(off))); const g = d.games.find(g => g.lk === lk && g.state === 'post'); return g && g.id; }, [lk, off]);
        expect(id, `un match ${lk} terminé dans les données figées`).toBeTruthy();
        await page.evaluate(id => openMatch(id), id);
        await expect(page.locator('#match .ev.ld').first()).toBeVisible({ timeout: 15000 });
        await page.waitForTimeout(1000); // fin de l'animation d'ouverture
        expect(await page.evaluate(ldCheck), 'meilleurs joueurs : chevauchements').toEqual([]);
        const head = await page.evaluate(() => {
          const g = document.querySelector('#match .score .g'); const W = document.querySelector('#match').clientWidth; const bad = [];
          const kids = [...g.children].map(c => c.getBoundingClientRect());
          for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) if (Math.min(kids[i].right, kids[j].right) - Math.max(kids[i].left, kids[j].left) > 1) bad.push(`blocs ${i} et ${j} se chevauchent`);
          g.querySelectorAll('.tm').forEach(t => { const b = t.getBoundingClientRect(); [...t.children].forEach(c => { const r = c.getBoundingClientRect(); if (r.left < b.left - 1 || r.right > b.right + 1) bad.push(`« ${c.textContent || 'logo'} » sort de son bloc`); });
            const sm = t.querySelector('small'); if (sm && sm.getBoundingClientRect().height > parseFloat(getComputedStyle(sm).lineHeight || 16) * 1.5) bad.push(`bilan « ${sm.textContent} » sur deux lignes`); });
          if (document.querySelector('#match').scrollWidth > W + 1) bad.push('le centre de match déborde en largeur');
          return bad;
        });
        expect(head, 'en-tête du match').toEqual([]);
      });
    }
  });
}

test('test de charge à 390 px : les noms ESPN les plus larges, deux à deux, tiennent sans être coupés', async ({ page }) => {
  await boot(page);
  await homeReady(page);
  const r = await page.evaluate(names => {
    const box = document.createElement('div'); box.style.cssText = 'padding:0 20px'; document.querySelector('#v-home .hmain').appendChild(box);
    const mk = (x, y, sc) => crow({ id: 'z', lk: 'pl', sport: 'soccer', state: sc ? 'in' : 'pre', stName: '', short: '', clock: "67'", period: 2, date: Date.now() + 3600e3, details: [], home: { name: x, short: x, abbr: 'AAA', logo: '', score: sc ? '105' : '', rec: '' }, away: { name: y, short: y, abbr: 'BBB', logo: '', score: sc ? '98' : '', rec: '' } });
    const probe = document.createElement('span'); probe.style.cssText = 'font:600 15px Inter;white-space:nowrap;position:absolute'; document.body.appendChild(probe);
    const wd = n => Math.max(...n.split(/\s+/).map(t => { probe.textContent = t; return probe.getBoundingClientRect().width; }));
    const top = names.map(n => [n, wd(n)]).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]); probe.remove();
    const over = [], split = [];
    for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) for (const sc of [0, 1]) {
      box.innerHTML = mk(top[i], top[j], sc); const row = box.firstChild;
      if (row.scrollWidth > row.clientWidth + 1) over.push(top[i] + ' / ' + top[j]);
      row.querySelectorAll('.h>span,.a>span').forEach(s => { if (!s.textContent.trim() || s.classList.contains('lg')) return; const lh = parseFloat(getComputedStyle(s).lineHeight) || 19.5; if (Math.round(s.getBoundingClientRect().height / lh) > s.textContent.split(/\s+/).length) split.push(s.textContent); });
    }
    box.remove(); return { pairs: top.length * (top.length - 1), over, split };
  }, NAMES);
  expect(r.pairs).toBe(132);
  expect(r.over, 'paires qui débordent').toEqual([]);
  expect(r.split, 'noms coupés').toEqual([]);
});

test.describe('iPad', () => {
  test.use({ viewport: { width: 1024, height: 1366 } });
  test('grand écran : navigation à gauche et actus des suivis à droite de l\'accueil', async ({ page }) => {
    await boot(page);
    await homeReady(page);
    const nav = await page.locator('#nav').boundingBox();
    expect(nav.height).toBeGreaterThan(nav.width); // verticale
    expect(nav.x).toBeLessThan(10);
    await expect(page.locator('#v-home .hside')).toBeVisible();
    expect(await page.evaluate(() => document.scrollingElement.scrollWidth)).toBeLessThanOrEqual(1024);
  });
});
