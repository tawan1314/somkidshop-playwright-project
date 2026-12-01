import { test } from '../../fixtures/baseTest';
import { testData } from '../../test-data/testData.data';

test.describe('SCENARIO-การค้นหา', () => {
  test(
    'SOMKID_SEARCH_07-ค้นหาสินค้าโดยเลือกหมวดหมู่สินค้า',
    async ({ mainPage, productListPage }) => {
      await mainPage.validateHeader();
      await mainPage.selectCategory('tractor');
      await productListPage.validateHeaderCategory('tractor');
      await productListPage.validateSearchResultCount();
      await productListPage.validateProductInfo(testData.productInfo.tractor);
    },
  );
});