import { expect, Page } from '@playwright/test';
import {
  EngineInfo,
  BaseProductInfo,
  PeripheralsInfo,
  ReplacementPartInfo,
  TractorInfo,
  WalkBehindTractorInfo,
} from '../types/dataType.type';
import { uiText } from '../test-data/uiText.data';
import { BasePage } from './basePage';

export class ProductInfoPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get productName() {
    return this.page.getByRole('heading', { level: 1 });
  }

  private get productGallery() {
    return this.page.getByRole('button', { name: uiText.product.gallery.firstImageButton });
  }

  private get galleryThumbnails() {
    return this.page.getByRole('button', { name: uiText.product.gallery.thumbnailPattern });
  }

  private get galleryCounter() {
    return this.page.getByText(uiText.product.gallery.counterPattern);
  }

  private get productSpecificationsTrigger() {
    return this.page.getByText(uiText.product.specificationsHeading);
  }

  private get addToCartButton() {
    return this.page.getByRole('button', { name: uiText.product.addToCartButton });
  }

  private get viewCartLink() {
    return this.page.getByRole('link', { name: uiText.product.viewCartLink });
  }

  private get cartLink() {
    return this.page.getByRole('link', { name: uiText.product.cartLink });
  }

  private productField(label: string) {
    return this.page
      .getByTestId('product-spec')
      .locator('dt')
      .filter({ hasText: label })
      .locator('xpath=following-sibling::dd[1]');
  }

  async validateHeader() {
    await expect(this.page.getByText(uiText.product.detailsHeading, { exact: true })).toBeVisible();
  }

  async verifyEngineInfo(productInfo: EngineInfo) {
    await this.verifyCommonProductInfo(productInfo);
    if (!(await this.productField(uiText.product.fields.series).isVisible())) {
      await this.productSpecificationsTrigger.click();
    }

    await expect(this.productField(uiText.product.fields.series)).toContainText(productInfo.series);
    await expect(this.productField(uiText.product.fields.model)).toContainText(productInfo.model);
    await expect(this.productField(uiText.product.fields.power)).toContainText(productInfo.power);
    await expect(this.productField(uiText.product.fields.startingSystem)).toContainText(productInfo.startingSystem);
  }

  async verifyPartInfo(productInfo: ReplacementPartInfo) {
    await this.verifyCommonProductInfo(productInfo);
    await expect(this.productField(uiText.product.fields.partAuthenticity)).toContainText(productInfo.oeType);
    await expect(this.productField(uiText.product.fields.partCode)).toContainText(productInfo.code);
    await expect(this.productField(uiText.product.fields.partType)).toContainText(productInfo.type);
    await expect(this.productField(uiText.product.fields.compatibleModel)).toContainText(productInfo.useWithModel);
    await expect(this.productField(uiText.product.fields.compatibleVehicle)).toContainText(productInfo.useWithCarType);
  }

  async verifyPeripheralsInfo(productInfo: PeripheralsInfo) {
    await this.verifyCommonProductInfo(productInfo);
    await expect(this.productField(uiText.product.fields.peripheralType)).toContainText(productInfo.type);
  }

  async verifyWalkBehindTractorInfo(productInfo: WalkBehindTractorInfo) {
    await this.verifyCommonProductInfo(productInfo);
    await expect(this.productField(uiText.product.fields.tractorFrameBrand)).toContainText(productInfo.model);
    await expect(this.productField(uiText.product.fields.power)).toContainText(productInfo.power);
    await expect(this.productField(uiText.product.fields.engineBrand)).toContainText(productInfo.engineBrand);
  }

  async verifyTractorInfo(productInfo: TractorInfo) {
    await this.verifyCommonProductInfo(productInfo);
    await expect(this.productField(uiText.product.fields.model)).toContainText(productInfo.model);
    await expect(this.productField(uiText.product.fields.power)).toContainText(productInfo.power);
    await expect(this.productField(uiText.product.fields.driveSystem)).toContainText(productInfo.driveTrain);
  }

  async clickBackButton() {
    await this.page.getByRole('button', { name: uiText.product.backButton }).click();
  }

  async validateAddToCartButton() {
    await expect(this.addToCartButton).toBeVisible();
  }

  async clickAddToCartButton() {
    await this.validateAddToCartButton();
    await this.addToCartButton.click({ delay: 500 });
    await expect(this.viewCartLink).toBeVisible();
  }

  async validateViewCartButton() {
    await expect(this.viewCartLink).toBeVisible();
  }

  async clickViewCartButton() {
    await this.viewCartLink.click();
  }

  async validateNumberOfItemsInCart(expectedCount: number) {
    await expect(this.cartLink.getByText(String(expectedCount), { exact: true })).toBeVisible();
  }

  async validateCartButton() {
    await expect(this.cartLink).toBeVisible();
  }

  async clickCartButton() {
    await this.cartLink.click();
  }

  async getProductPictureCount(): Promise<number> {
    const counterText = (await this.galleryCounter.textContent())?.trim();
    const total = Number(counterText?.split('/')[1]);

    if (!Number.isInteger(total) || total < 1) {
      throw new Error(`Could not read the product gallery count from "${counterText ?? ''}".`);
    }

    return total;
  }

  async verifyProductPictures() {
    const pictureCount = await this.getProductPictureCount();
    await expect(this.productGallery).toBeVisible();
    await expect(this.galleryThumbnails).toHaveCount(pictureCount);
  }

  private async verifyCommonProductInfo(productInfo: Pick<BaseProductInfo, 'name' | 'price' | 'brand'>) {
    await expect(this.productName).toContainText(productInfo.name);
    await expect(
      this.page.getByText(`${uiText.currency.symbol}${productInfo.price}`, { exact: true }),
    ).toBeVisible();
    await expect(this.productField(uiText.product.fields.brand)).toContainText(productInfo.brand);
  }
}
