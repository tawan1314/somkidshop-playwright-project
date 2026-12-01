import { test } from '../../fixtures/baseTest';
import { testData } from '../../test-data/testData.data';

test.describe('SCENARIO-เพิ่มสินค้าในตะกร้า', () => {
  test(
    'SOMKID_ADD_BASKET_01-เพิ่มสินค้าเข้าในตะกร้า',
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
      await productInfoPage.validateNumberOfItemsInCart(1);
      await productInfoPage.clickCartButton();

      await basketPage.validateHeader();
      await basketPage.verifyProductInfo(expectedBasketInfo);
      await basketPage.verifyPaymentMethods();
      await basketPage.verifyAmount(testData.basketProduct.product.price);
      await basketPage.verifyDeliveryAddress();
      await basketPage.verifyContactInfo();
      await basketPage.validateAddressHintLabel();
      await basketPage.validateSendButton();
      await basketPage.validateClearBasketButton();
    },
  );
});