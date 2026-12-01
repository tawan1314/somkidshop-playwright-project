import { test } from '../../fixtures/baseTest';
import { testData } from '../../test-data/testData.data';

test.describe('SCENARIO-ลบสินค้าออกจากตะกร้า', () => {
  test(
    'SOMKID_REMOVE_BASKET_02-ลบสินค้าแต่ละรายการออกจากตะกร้า',
    async ({ mainPage, productListPage, productInfoPage, basketPage }) => {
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
      await basketPage.removeProduct(testData.basketProduct.product.name);
      await basketPage.verifyBasketIsEmpty();
    },
  );
});
