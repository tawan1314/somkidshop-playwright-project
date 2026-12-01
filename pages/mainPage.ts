import { expect, Page } from '@playwright/test';
import { uiText } from '../test-data/uiText.data';
import { BasePage } from './basePage';

export class MainPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get headerLogo() {
    return this.page.getByRole('link', { name: new RegExp(uiText.brand.shop, 'i') });
  }

  private get searchInput() {
    return this.page.getByRole('searchbox', { name: uiText.main.searchInput });
  }

  private get searchButton() {
    return this.page.getByRole('button', { name: uiText.main.startSearch, exact: true });
  }

  private get categoryNavigation() {
    return this.page.getByRole('navigation', { name: uiText.main.categoryNavigation });
  }

  private get sellAndTradeLink() {
    return this.page.locator('[data-testid="sell-chip"]');
  }

  async validateHeader() {
    await expect(this.headerLogo).toBeVisible();
    await expect(this.headerLogo).toContainText(uiText.brand.thai);
  }

  async searchProduct(productName: string) {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async selectCategory(category: keyof typeof uiText.category) {
    const categoryLink = this.categoryNavigation.getByRole('link', {
      name: uiText.category[category],
      exact: true,
    });
    await expect(categoryLink).toBeVisible();
    await categoryLink.click();
  }

  async clickSellAndTurnButton() {
    await expect(this.sellAndTradeLink).toBeVisible();
    await this.sellAndTradeLink.click();
  }

  async validateShopInformation() {
    await expect(this.page.getByText(uiText.main.shopTrust)).toBeVisible();
  }

  async validateReviewSection() {
    await expect(this.page.getByRole('heading', { name: uiText.main.deliveredReviews })).toBeVisible();
    await expect(this.page.getByRole('link', { name: uiText.main.seeAllReviews })).toBeVisible();
  }

  async validateSecondHandProductSection() {
    await expect(this.page.getByRole('heading', { name: uiText.main.secondHandProducts })).toBeVisible();
  }

  async clickMainMenuTab(menuName: string) {
    const menuLink = this.page.getByRole('navigation', { name: uiText.main.mainMenu }).getByRole('link', {
      name: menuName,
      exact: true,
    });
    await expect(menuLink).toBeVisible();
    await menuLink.click();
  }
}
