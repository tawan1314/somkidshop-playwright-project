import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async capturePage(caseNo: string, pageName: string, filename: string) {
    await this.page.screenshot({
      path: `resultPictures/${caseNo}/${pageName}/${filename}`,
      fullPage: true,
    });
  }

  async calculateAmount(amount: string, quantity: number): Promise<string> {
    const amountNumber = parseFloat(amount.replace(/,/g, ''));
    const totalAmount = amountNumber * quantity;
    return totalAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }
}