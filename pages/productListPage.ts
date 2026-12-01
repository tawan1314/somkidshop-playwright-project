import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage';
import { ProductListInfo } from '../types/dataType.type';
import { uiText } from '../test-data/uiText.data';

export class ProductListPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get pageHeading() {
    return this.page.getByRole('heading', { level: 1 });
  }

  private get productCards() {
    return this.page.locator('.rounded-card.bg-white.shadow-card');
  }

  private get filterGroups() {
    return this.page.locator('div.-mx-3\\.5.flex.gap-2');
  }

  private get noResultsMessage() {
    return this.page.getByText(uiText.search.noResultsMessage, { exact: true });
  }

  private get searchResultCount() {
    return this.page.getByText(uiText.search.resultCountPattern);
  }

  async validateHeaderAllProduct() {
    await expect(this.pageHeading).toHaveText(uiText.productList.allProductsHeading);
  }

  async validateHeaderCategory(category: keyof typeof uiText.category) {
    await expect(this.pageHeading).toHaveText(uiText.category[category]);
  }

  async validateHeaderSearching(searchTerm: string) {
    await expect(this.pageHeading).toContainText(`${uiText.search.resultsHeading} "${searchTerm}"`);
  }

  async validateProductFilter() {
    const filterButtons = this.filterGroups.first().getByRole('button');
    await expect(filterButtons).toHaveText([...uiText.productList.filters]);
  }

  async validateProductSort() {
    const sortButtons = this.filterGroups.nth(1).getByRole('button');
    await expect(sortButtons).toHaveText([...uiText.productList.sortOptions]);
  }

  async validateSearchResultCount() {
    const hasNoResults = await this.noResultsMessage.isVisible();
    const productCount = hasNoResults ? 0 : await this.productCards.count();

    await expect(this.searchResultCount).toHaveText(uiText.search.resultCount(productCount));
  }

  async validateProductInfo(productInfo: ProductListInfo) {
    const productHeading = this.page.getByRole('heading', {
      name: productInfo.name,
      exact: true,
    });
    const productCard = this.productCards.filter({ has: productHeading });

    await expect(productHeading).toBeVisible();
    await expect(
      productCard.getByText(`${uiText.currency.symbol}${productInfo.price}`, { exact: true }),
    ).toBeVisible();
  }

  async selectProduct(productInfo?: ProductListInfo) {
    if (productInfo) {
      const productHeading = this.page.getByRole('heading', {
        name: productInfo.name,
        exact: true,
      });
      await expect(productHeading).toBeVisible();
      await productHeading.click();
      return;
    }

    await this.productCards.first().click();
  }

  async validateNoSearchResults() {
    await expect(this.noResultsMessage).toBeVisible();
  }
}
