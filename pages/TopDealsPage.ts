import { expect, type Locator, type Page } from '@playwright/test';

export interface Deal {
  name: string;
  price: number;
}

export class TopDealsPage {
  private readonly table: Locator;

  constructor(private readonly page: Page) {
    this.table = page.getByRole('table');
  }

  async findLowestPriceDeals(): Promise<Deal[]> {
    await this.page
      .getByRole('combobox', { name: 'Page size:' })
      .selectOption('20');

    const rows = this.table.locator('tbody tr');
    await expect(rows.first()).toBeVisible();

    const deals: Deal[] = [];
    for (const row of await rows.all()) {
      const cells = row.getByRole('cell');
      const name = (await cells.nth(0).innerText()).trim();
      const price = Number(await cells.nth(1).innerText());
      expect(Number.isFinite(price), `Invalid price for ${name}`).toBe(true);
      deals.push({ name, price });
    }

    expect(deals.length, 'Expected at least one deal in the table').toBeGreaterThan(0);

    const minimumPrice = Math.min(...deals.map((deal) => deal.price));
    return deals.filter((deal) => deal.price === minimumPrice);
  }
}
