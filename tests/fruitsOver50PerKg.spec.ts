import { expect, test } from '@playwright/test';
import { GreenKartPage } from '../pages/GreenKartPage';

test('buys fruits priced over 50 per kilogram', async ({ page }) => {
  const greenKart = new GreenKartPage(page);
  const fruitsSoldPerKilogram = [
    'Apple',
    'Banana',
    'Grapes',
    'Mango',
    'Musk Melon',
    'Orange',
    'Pears',
    'Pomegranate',
    'Water Melon',
  ];

  await greenKart.open();
  const selectedFruits = await greenKart.addProductsByPrice(
    fruitsSoldPerKilogram,
    50,
    'above',
  );

  expect(selectedFruits.length).toBeGreaterThan(0);
  console.log(
    'Fruits over 50 per kilogram added to cart:',
    selectedFruits.map(({ name, price }) => `${name} (₹${price})`).join(', '),
  );

  await greenKart.proceedToCheckout(selectedFruits.map(({ name }) => name));
  await greenKart.completeOrder();
});
