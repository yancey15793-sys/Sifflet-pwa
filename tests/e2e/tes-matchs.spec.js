import { test, expect, boot, homeReady } from '../support/fixtures.js';

// Depuis le 18 décembre 2026, « Tes matchs » réunit les matchs des clubs suivis et ceux des ligues suivies,
// dans l'ordre des favoris (un match de club juste avant ceux de sa ligue), en un seul bloc ; « Tous les matchs » ne garde que les autres ligues.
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
      tes: tes.map(g => ({ lk: g.lk, state: g.state, date: g.date, club: isMine(g) })),
      labels: sec ? sec.querySelectorAll('.glabel').length : -1,
      tous: [...document.querySelectorAll('#v-home .acc [data-act="acc"]')].map(b => b.dataset.k),
    };
  });
  expect(r.leagues, 'données figées : la NBA et une ligue non suivie jouent ce jour-là').toEqual(expect.arrayContaining(['nba', 'nhl']));
  expect(r.tes.length, 'tous les matchs des suivis sont dans « Tes matchs »').toBe(r.expected);
  expect(r.tes.filter(g => g.lk === 'nba').length).toBeGreaterThan(0);
  expect(r.tes.filter(g => !['nba', 'pl', 'll'].includes(g.lk) && !g.club), 'aucune ligue non suivie dans « Tes matchs »').toEqual([]);
  expect(r.tous, '« Tous les matchs » ne garde que les ligues non suivies').toContain('nhl');
  expect(r.tous.filter(k => ['nba', 'pl', 'll'].includes(k))).toEqual([]);
  // un seul bloc, sans sous-titres (en direct, à venir, terminés), dans l'ordre des favoris :
  // le match des Knicks avant les autres matchs NBA, puis la NBA, puis la Premier League et la Liga ; à rang égal, le plus tôt d'abord
  expect(r.labels, 'aucun sous-titre dans « Tes matchs »').toBe(0);
  const rank = x => x.club ? 0.5 : fav.indexOf('L:' + x.lk);
  for (let i = 1; i < r.tes.length; i++) {
    const a = r.tes[i - 1], b = r.tes[i];
    expect(rank(a) <= rank(b), `ordre des favoris : ${a.lk} puis ${b.lk}`).toBe(true);
    if (rank(a) === rank(b)) expect(a.date <= b.date, 'à rang égal, le match le plus tôt d\'abord').toBe(true);
  }
  expect(r.tes[0].club, 'le match des Knicks ouvre la liste').toBe(true);
});
