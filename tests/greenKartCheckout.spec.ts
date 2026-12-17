import { test } from '@playwright/test';
import { GreenKartPage } from '../pages/GreenKartPage';

test('searches, adds three fruits, and completes the order', async ({ page }) => {
  const greenKart = new GreenKartPage(page);
  const products = ['Brocolli', 'Cauliflower', 'Cucumber'];

  await greenKart.open();

  for (const product of products) {
    await greenKart.addProductToCart(product);
  }

  await greenKart.proceedToCheckout(products);
  await greenKart.completeOrder();
});
