import { expect, test } from '../../fixtures/baseTest';
import { siteUrl } from '../../config/site';

test.describe('SCENARIO-ตะกร้าสินค้าว่าง', () => {
  test(
    'SOMKID_CART_01-แสดงตะกร้าว่างและไปเลือกสินค้าได้',
    async ({ page, basketPage, productListPage }) => {
      await page.goto(siteUrl('/cart'));
      await basketPage.validateHeader();
      await basketPage.verifyBasketIsEmpty();
      await basketPage.continueShopping();

      await expect(page).toHaveURL(siteUrl('/c/walking-tractor'));
      await productListPage.validateHeaderCategory('walkingTractor');
    },
  );
});
