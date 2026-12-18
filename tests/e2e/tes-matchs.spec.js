import { test, expect, boot, homeReady } from '../support/fixtures.js';

// Depuis le 18 décembre 2026, « Tes matchs » réunit les matchs des clubs suivis et ceux des ligues suivies,
// dans l'ordre des favoris (un match de club juste avant ceux de sa ligue) ; « Tous les matchs » ne garde que les autres ligues.
test('« Tes matchs » montre les matchs des ligues suivies, « Tous les matchs » seulement les autres', async ({ page }) => {
  const fav = ['C:nyk', 'L:nba', 'L:pl', 'L:ll'];
  await boot(page, { store: { onboarded: true, fav, spo0: 1 } });
  await homeReady(page);
  const r = await page.evaluate(async () => {
    UI.day = -1; await loadDay(ymd(dayOf(-1))); renderHome();
    const games = D.days[ymd(dayOf(-1))].games;
    const sec = document.querySelector('#v-home section[aria-labelledby="tm"]');
    const tes = sec ? [...sec.querySelectorAll('[data-act="match"]')].map(e => findGame(e.dataset.id)) : [];
    return {
      leagues: [...new Set(games.map(g => g.lk))],
      expected: games.filter(g => S.leagues.includes(g.lk) || isMine(g)).length,
      tes: tes.map(g => ({ lk: g.lk, state: g.state, club: isMine(g) })),
      tous: [...document.querySelectorAll('#v-home .acc [data-act="acc"]')].map(b => b.dataset.k),
    };
  });
  expect(r.leagues, 'données figées : la NBA et une ligue non suivie jouent ce jour-là').toEqual(expect.arrayContaining(['nba', 'nhl']));
  expect(r.tes.length, 'tous les matchs des suivis sont dans « Tes matchs »').toBe(r.expected);
  expect(r.tes.filter(g => g.lk === 'nba').length).toBeGreaterThan(0);
  expect(r.tes.filter(g => !['nba', 'pl', 'll'].includes(g.lk) && !g.club), 'aucune ligue non suivie dans « Tes matchs »').toEqual([]);
  expect(r.tous, '« Tous les matchs » ne garde que les ligues non suivies').toContain('nhl');
  expect(r.tous.filter(k => ['nba', 'pl', 'll'].includes(k))).toEqual([]);
  // dans chaque groupe (en direct, à venir, terminés), un match des Knicks passe avant les autres matchs NBA
  for (const st of ['in', 'pre', 'post']) {
    const g = r.tes.filter(x => x.state === st); const firstOther = g.findIndex(x => !x.club);
    if (firstOther >= 0) expect(g.slice(firstOther).some(x => x.club), `groupe ${st} : match de club après ceux de sa ligue`).toBe(false);
  }
});
