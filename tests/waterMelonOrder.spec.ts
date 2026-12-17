import { test } from '@playwright/test';
import { GreenKartPage } from '../pages/GreenKartPage';

test('orders two Water Melons', async ({ page }) => {
  const greenKart = new GreenKartPage(page);
  const product = 'Water Melon';

  await greenKart.open();
  await greenKart.addProductToCart(product, 2);
  await greenKart.proceedToCheckout([product], { [product]: 2 });
  await greenKart.completeOrder();
});
