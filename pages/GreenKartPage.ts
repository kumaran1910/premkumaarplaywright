import { expect, type Locator, type Page } from '@playwright/test';

export class GreenKartPage {
  private readonly searchBox: Locator;

  constructor(private readonly page: Page) {
    this.searchBox = page.getByRole('searchbox', {
      name: 'Search for Vegetables and Fruits',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async openTopDeals(): Promise<Page> {
    const topDealsLink = this.page.getByRole('link', {
      name: 'Top Deals',
      exact: true,
    });
    const dealsPagePromise = this.page.waitForEvent('popup');
    await topDealsLink.press('Enter');

    const dealsPage = await dealsPagePromise;
    await dealsPage.waitForLoadState('domcontentloaded');
    return dealsPage;
  }

  async addProductToCart(productName: string, quantity = 1): Promise<void> {
    await this.searchBox.fill(productName);

    const productCard = this.getProductCard(productName);
    await expect(productCard).toBeVisible();
    await productCard.getByRole('spinbutton').fill(String(quantity));
    await productCard.getByRole('button', { name: 'ADD TO CART' }).click();
  }

  async addProductsByPrice(
    productNames: string[],
    priceThreshold: number,
    comparison: 'below' | 'above',
  ): Promise<Array<{ name: string; price: number }>> {
    const addedProducts: Array<{ name: string; price: number }> = [];

    for (const productName of productNames) {
      await this.searchBox.fill(productName);

      const productCard = this.getProductCard(productName);
      await expect(productCard).toBeVisible();

      const priceText = await productCard.locator('p').first().innerText();
      const price = Number(priceText.replace(/[^\d.]/g, ''));
      expect(Number.isFinite(price), `Could not read price for ${productName}`).toBe(
        true,
      );

      const matchesPrice = comparison === 'below'
        ? price < priceThreshold
        : price > priceThreshold;
      if (matchesPrice) {
        await productCard.getByRole('button', { name: 'ADD TO CART' }).click();
        addedProducts.push({ name: productName, price });
      }
    }

    return addedProducts;
  }

  async proceedToCheckout(
    productNames: string[],
    quantities: Record<string, number> = {},
  ): Promise<void> {
    await this.page
      .getByRole('link', { name: /^Cart(?:\s+\d+)?$/ })
      .click();

    const checkoutButton = this.page.getByRole('button', {
      name: 'PROCEED TO CHECKOUT',
    });
    await expect(checkoutButton).toBeVisible();
    await checkoutButton.press('Enter');

    await expect(this.page).toHaveURL(/#\/cart$/);
    for (const productName of productNames) {
      const productRow = this.page
        .getByRole('row')
        .filter({ hasText: `${productName} - 1 Kg` });
      await expect(productRow).toBeVisible();
      await expect(productRow.getByRole('cell').nth(2)).toHaveText(
        String(quantities[productName] ?? 1),
      );
    }

    await this.page.getByRole('button', { name: 'Place Order' }).click();
  }

  async completeOrder(): Promise<void> {
    await expect(this.page).toHaveURL(/#\/country$/);
    await this.page.getByRole('combobox').selectOption({ label: 'India' });
    await this.page.getByRole('checkbox').check();
    await this.page.getByRole('button', { name: 'Proceed', exact: true }).click();

    await expect(
      this.page.getByText('Thank you, your order has been placed successfully'),
    ).toBeVisible();
  }

  private getProductCard(productName: string): Locator {
    const headingName = new RegExp(
      `^${productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?: - 1 Kg)?$`,
    );

    return this.page.locator('.product').filter({
      has: this.page.getByRole('heading', {
        name: headingName,
      }),
    });
  }
}
