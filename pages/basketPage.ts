import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage';
import { BasketInfo } from '../types/dataType.type';
import { uiText } from '../test-data/uiText.data';

export class BasketPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get paymentMethodLabel() {
    return this.page.getByText(uiText.cart.paymentMethod, { exact: true });
  }

  private get totalAmount() {
    return this.page.getByTestId('cart-total');
  }

  private get deliveryAddressButton() {
    return this.page.getByRole('button', { name: uiText.cart.deliveryAddress });
  }

  private get callbackPhoneInput() {
    return this.page.getByLabel(uiText.cart.callbackPhone);
  }

  private get addressHint() {
    return this.page.getByTestId('address-hint');
  }

  private get sendOrderButton() {
    return this.page.getByRole('button', { name: uiText.cart.sendOrder });
  }

  private get clearBasketButton() {
    return this.page.getByRole('button', { name: uiText.cart.clear, exact: true });
  }

  async validateHeader() {
    await expect(this.page.getByRole('heading', { name: uiText.cart.heading, exact: true })).toBeVisible();
    await expect(this.page.getByText(uiText.cart.description, { exact: true })).toBeVisible();
  }

  async verifyProductInfo(basketInfo: BasketInfo) {
    const productLink = this.page.getByRole('link', {
      name: basketInfo.product.name,
      exact: true,
    }).first();
    const productPrice = this.page.locator('span.font-kanit.text-sm.font-semibold.text-navy', {
      hasText: `${basketInfo.product.price}${uiText.currency.suffix}`,
    });

    await expect(productLink).toBeVisible();
    await expect(productPrice).toBeVisible();
    await expect(this.page.getByText(String(basketInfo.quantity), { exact: true }).first()).toBeVisible();
  }

  async verifyPaymentMethods() {
    await expect(this.paymentMethodLabel).toBeVisible();
    await expect(this.page.getByRole('button', { name: uiText.cart.cashPayment, exact: true })).toBeVisible();
    await expect(
      this.page.getByRole('button', { name: uiText.cart.installmentPayment, exact: true }),
    ).toBeVisible();
  }

  async verifyAmount(amount: string) {
    const expectedTotal = await this.calculateAmount(amount, 1);
    await expect(this.page.getByText(uiText.cart.estimatedTotal, { exact: true })).toBeVisible();
    await expect(this.totalAmount).toContainText(`${expectedTotal}${uiText.currency.suffix}`);
  }

  async verifyDeliveryAddress() {
    await expect(this.page.getByRole('heading', { name: uiText.cart.deliveryHeading })).toBeVisible();
    await expect(this.page.getByText(uiText.cart.deliveryDescription)).toBeVisible();
    await expect(this.deliveryAddressButton).toBeVisible();
    await expect(this.page.getByRole('button', { name: uiText.cart.pickupAtStore })).toBeVisible();
  }

  async verifyContactInfo() {
    await expect(this.callbackPhoneInput).toBeVisible();
    await expect(this.page.getByText(uiText.cart.callbackPhoneHelp)).toBeVisible();
  }

  async validateAddressHintLabel() {
    await expect(this.addressHint).toBeVisible();
  }

  async validateSendButton() {
    await expect(this.sendOrderButton).toBeVisible();
  }

  async clickSendButton() {
    await this.sendOrderButton.click();
  }

  async validateClearBasketButton() {
    await expect(this.clearBasketButton).toBeVisible();
  }

  async clickClearBasketButton() {
    await this.clearBasketButton.click();
  }

  async removeProduct(productName: string) {
    await this.page
      .getByRole('button', { name: uiText.cart.removeProduct(productName), exact: true })
      .click();
  }

  async verifyBasketIsEmpty() {
    await expect(this.page.getByText(uiText.cart.emptyMessage, { exact: true })).toBeVisible();
    await expect(
      this.page.getByRole('link', { name: uiText.cart.continueShopping, exact: true }),
    ).toBeVisible();
  }

  async continueShopping() {
    await this.page.getByRole('link', { name: uiText.cart.continueShopping, exact: true }).click();
  }
}
