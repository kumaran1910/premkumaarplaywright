import { expect, test } from '@playwright/test';
import { GreenKartPage } from '../pages/GreenKartPage';

test('buys vegetables priced below 50', async ({ page }) => {
  const greenKart = new GreenKartPage(page);
  const vegetables = [
    'Brocolli',
    'Cauliflower',
    'Cucumber',
    'Beetroot',
    'Carrot',
    'Tomato',
    'Beans',
    'Brinjal',
    'Capsicum',
    'Mushroom',
    'Potato',
    'Pumpkin',
    'Corn',
    'Onion',
  ];

  await greenKart.open();
  const selectedVegetables = await greenKart.addProductsByPrice(
    vegetables,
    50,
    'below',
  );

  expect(selectedVegetables.length).toBeGreaterThan(0);
  console.log(
    'Vegetables added to cart:',
    selectedVegetables
      .map(({ name, price }) => `${name} (₹${price})`)
      .join(', '),
  );

  await greenKart.proceedToCheckout(
    selectedVegetables.map(({ name }) => name),
  );
  await greenKart.completeOrder();
});
