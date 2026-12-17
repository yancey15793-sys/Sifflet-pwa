import { test, expect, boot } from '../support/fixtures.js';

test('au premier lancement, les premiers pas s\'ouvrent et l\'ordre des choix devient l\'ordre de l\'app', async ({ page }) => {
  await boot(page, { store: null });
  await expect(page.locator('#onb')).toContainText('Choisis tes terrains');
  await page.locator('[data-act="ob-start"]').click();
  await expect(page.locator('#onb')).toContainText('Suis tes clubs et tes ligues');
  const rows = page.locator('#ob-list [data-act="ob-tog"]');
  const ids = await rows.evaluateAll(b => b.slice(0, 3).map(x => x.dataset.id));
  for (const id of ids) await page.locator(`#ob-list [data-act="ob-tog"][data-id="${id}"]`).first().click();
  await expect(page.locator('#ob-tray [data-act="ob-tog"]')).toHaveCount(3); // le bac numéroté
  await page.locator('[data-act="ob-next"]').click();
  await expect(page.locator('#onb')).toContainText('Range tes favoris');
  await page.locator('[data-act="ob-mv"][data-i="1"][data-d="-1"]').click(); // le 2e passe en tête
  await page.locator('[data-act="ob-done"]').click();
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem('sifflet.v1')));
  expect(s.onboarded).toBe(true);
  expect(s.fav.slice(0, 3)).toEqual([ids[1], ids[0], ids[2]]);
  const rail = await page.locator('#v-home [data-act="filter"]').evaluateAll(b => b.map(x => x.dataset.fi));
  expect(rail.slice(0, 3)).toEqual([ids[1], ids[0], ids[2]]);
});

test('« Plus tard » ferme les premiers pas et garde les suivis par défaut', async ({ page }) => {
  await boot(page, { store: null });
  await page.locator('[data-act="ob-later"]').click();
  await expect(page.locator('#onb')).not.toBeVisible();
  const s = await page.evaluate(() => ({ onb: S.onboarded, fav: S.fav }));
  expect(s.onb).toBe(true);
  expect(s.fav.length).toBeGreaterThan(0);
});
