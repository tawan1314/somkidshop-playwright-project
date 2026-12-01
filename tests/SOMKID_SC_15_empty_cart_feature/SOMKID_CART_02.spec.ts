import { test } from '../../fixtures/baseTest';
import { testData } from '../../test-data/testData.data';

test.describe('SCENARIO-ตะกร้าสินค้า', () => {
  test(
    'SOMKID_CART_02-สินค้าในตะกร้ายังคงอยู่หลังโหลดหน้าใหม่',
    async ({ mainPage, productListPage, productInfoPage, basketPage, page }) => {
      const expectedBasketInfo = {
        product: testData.basketProduct.product,
        quantity: testData.basketProduct.quantity,
      };

      await mainPage.validateHeader();
      await mainPage.searchProduct(testData.basketProduct.searchTerm);
      await productListPage.validateHeaderSearching(testData.basketProduct.searchTerm);
      await productListPage.validateSearchResultCount();
      await productListPage.selectProduct();

      await productInfoPage.validateHeader();
      await productInfoPage.clickAddToCartButton();
      await productInfoPage.validateNumberOfItemsInCart(testData.basketProduct.quantity);
      await productInfoPage.clickCartButton();

      await basketPage.validateHeader();
      await basketPage.verifyProductInfo(expectedBasketInfo);
      await page.reload();
      await basketPage.validateHeader();
      await basketPage.verifyProductInfo(expectedBasketInfo);
      await basketPage.verifyAmount(testData.basketProduct.product.price);

      await basketPage.clickClearBasketButton();
      await basketPage.verifyBasketIsEmpty();
    },
  );
});
