import { test, expect, boot, homeReady, FAVS } from '../support/fixtures.js';

// Depuis le 18 décembre 2026 (comme chez FotMob) : dans « Tous les matchs », toutes les compétitions sont repliées
// à l'ouverture, plusieurs peuvent être ouvertes ensemble, « Tout afficher » et « Tout masquer » les ouvrent ou les ferment toutes,
// et ce qui est ouvert le reste d'un jour à l'autre.
test('compétitions repliées, plusieurs ouvertes, Tout afficher et Tout masquer', async ({ page }) => {
  await boot(page, { store: { onboarded: true, fav: FAVS.filter(x => x[0] === 'C'), spo0: 1 } });
  await homeReady(page);
  const acc = page.locator('#v-home .acc'), open = page.locator('#v-home .acc.open'), all = page.locator('#v-home .accall button');
  const n = await acc.count();
  expect(n, 'plusieurs compétitions dans les données figées').toBeGreaterThan(2);
  await expect(open).toHaveCount(0);
  await expect(all).toHaveText('Tout afficher');

  const keys = await page.$$eval('#v-home .acc [data-act="acc"]', bs => bs.map(b => b.dataset.k));
  await page.click(`#v-home [data-act="acc"][data-k="${keys[0]}"]`);
  await page.click(`#v-home [data-act="acc"][data-k="${keys[1]}"]`);
  await expect(open).toHaveCount(2);
  await expect(page.locator(`#v-home [data-act="acc"][data-k="${keys[1]}"]`)).toHaveAttribute('aria-expanded', 'true');
  await page.click(`#v-home [data-act="acc"][data-k="${keys[0]}"]`);
  await expect(open).toHaveCount(1);

  await all.click();
  await expect(open).toHaveCount(n);
  await expect(all).toHaveText('Tout masquer');
  // changer de jour garde les compétitions ouvertes
  await page.evaluate(async () => { changeDay(-1); await loadDay(ymd(dayOf(-1))); renderHome(); changeDay(0); });
  await expect(open).toHaveCount(n);
  await all.click();
  await expect(open).toHaveCount(0);
  await expect(all).toHaveText('Tout afficher');
});
