import { expect, test } from '@playwright/test';
import { GreenKartPage } from '../pages/GreenKartPage';
import { TopDealsPage } from '../pages/TopDealsPage';

test('finds the deal with the minimum listed price', async ({ page }) => {
  const greenKart = new GreenKartPage(page);
  await greenKart.open();

  const dealsTab = await greenKart.openTopDeals();
  const topDeals = new TopDealsPage(dealsTab);
  const lowestPriceDeals = await topDeals.findLowestPriceDeals();

  expect(lowestPriceDeals).toEqual([{ name: 'Strawberry', price: 23 }]);
});
