import { test, expect, boot, homeReady, FAVS } from '../support/fixtures.js';

// Depuis le 18 décembre 2026 : aucun score masqué par défaut, quelle que soit la ligue (avant, la NBA l'était).
// Le mode sans spoiler ne s'active que par l'œil, et ce choix est respecté.
const played = async (page, off) => page.evaluate(async off => {
  const d = await loadDay(ymd(dayOf(off)));
  return d.games.filter(g => g.state !== 'pre' && g.home.score !== '').map(g => ({ lk: g.lk, masked: masked(g) }));
}, off);

test('au premier lancement, aucun score n\'est masqué, quelle que soit la ligue', async ({ page }) => {
  await boot(page); // suivis par défaut, aucun réglage sans spoiler
  await homeReady(page);
  expect(await page.evaluate(() => S.spoiler)).toEqual({});
  const games = [...await played(page, 0), ...await played(page, -1)];
  const lks = new Set(games.map(g => g.lk));
  expect(lks.has('nba') && lks.size >= 2, 'matchs joués en NBA et dans une autre ligue, dans les données figées').toBe(true);
  expect(games.filter(g => g.masked)).toEqual([]);
  await page.evaluate(() => { UI.day = -1; renderHome(); });
  await expect(page.locator('#v-home .crow .m small', { hasText: /^masqué$/ })).toHaveCount(0);
});

test('un appareil qui gardait la NBA masquée par défaut la retrouve visible, une seule fois', async ({ page }) => {
  await boot(page, { store: { onboarded: true, fav: FAVS, spoiler: { nba: true } } }); // réglage d'avant le 18 décembre
  await homeReady(page);
  expect(await page.evaluate(() => S.spoiler)).toEqual({});
  expect((await played(page, -1)).filter(g => g.masked)).toEqual([]);
  // la remise à zéro est notée : un œil activé ensuite reste activé
  await page.evaluate(() => { S.spoiler.nba = true; save(); });
  await page.reload(); await homeReady(page);
  expect(await page.evaluate(() => S.spoiler)).toEqual({ nba: true });
});

test('l\'œil barré masque toujours les scores de la ligue choisie, et seulement elle', async ({ page }) => {
  await boot(page, { store: { onboarded: true, fav: FAVS, spoiler: { nba: true }, spo0: 1 } });
  await homeReady(page);
  const games = await played(page, -1);
  const nba = games.filter(g => g.lk === 'nba'), other = games.filter(g => g.lk !== 'nba');
  expect(nba.length && other.length, 'matchs NBA et d\'autres ligues dans les données figées').toBeTruthy();
  expect(nba.every(g => g.masked)).toBe(true);
  expect(other.some(g => g.masked)).toBe(false);
});
