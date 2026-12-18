import { test, expect, boot } from '../support/fixtures.js';

// Depuis le 18 décembre 2026 : dans « Pour toi » et « Ligues », les lignes sous le grand article
// portent l'image de l'article en vignette de 96 px (.nrow.th). Sans image, ou si elle ne se charge pas,
// la ligne reste en texte sur toute la largeur (la classe th est retirée avec l'image).
// Données figées : les images d'ESPN (a.espncdn.com) se chargent, celles des autres sites échouent.
const rowsOf = page => page.$$eval('#v-news .nblock .nrow', rs => rs.map(r => {
  const n = D.news.find(x => x.id === r.dataset.id); const im = r.querySelector('.thumb');
  return { img: n && n.img || '', th: r.classList.contains('th'), thumb: !!im, loaded: !!(im && im.complete && im.naturalWidth), cols: getComputedStyle(r).gridTemplateColumns.split(' ').length };
}));

for (const width of [320, 390]) {
  test.describe(`iPhone ${width} px`, () => {
    test.use({ viewport: { width, height: 844 } });

    test('vignettes dans Pour toi et Ligues, texte pleine largeur sans image', async ({ page }) => {
      await boot(page);
      await page.evaluate(() => syncNews(true));
      await page.waitForFunction(() => !D.syncing && D.news.length > 0, null, { timeout: 20000 });
      await page.locator('#nav [data-v="news"]').click();
      let espnAll = 0;
      for (const tab of ['pt', 'lg']) {
        await page.locator(`#v-news .tabs [data-k="${tab}"]`).click();
        await page.evaluate(() => { document.querySelectorAll('#v-news .thumb').forEach(i => { i.loading = 'eager'; }); });
        await page.waitForFunction(() => [...document.querySelectorAll('#v-news .nblock .thumb')].every(i => i.complete), null, { timeout: 10000 });
        await page.waitForTimeout(200);
        const rows = await rowsOf(page);
        expect(rows.length, `lignes d'actus (${tab})`).toBeGreaterThan(3);
        const espn = rows.filter(r => /^https:\/\/a\.espncdn\.com\//.test(r.img));
        espnAll += espn.length;
        espn.forEach(r => { expect(r.loaded, 'vignette ESPN affichée').toBe(true); expect(r.cols).toBe(2); });
        expect(rows.filter(r => r.th && !r.thumb), 'colonne de vignette vide').toEqual([]);
        rows.filter(r => !r.thumb).forEach(r => expect(r.cols, 'ligne sans vignette en pleine largeur').toBe(1));
        expect(await page.evaluate(() => document.scrollingElement.scrollWidth)).toBeLessThanOrEqual(width);
      }
      // l'image d'une actu ESPN de Liverpool dépend de l'ordre d'arrivée des sources (doublon RSS et JSON) : on compte sur les deux onglets
      expect(espnAll, 'lignes avec une image ESPN').toBeGreaterThan(2);
    });
  });
}
