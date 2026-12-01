# 🛒 Somkid Shop - Web & Mobile Automation Testing

โปรเจคระบบทดสอบอัตโนมัติ (Test Automation) สำหรับเว็บไซต์ **Somkid Shop** พัฒนาด้วย **Playwright** และ **TypeScript** รองรับการทำงานแบบ Dual-Environment ทั้งบนอุปกรณ์มือถือจริง (ผ่าน Chrome DevTools Protocol - CDP) และบนระบบ CI/CD (GitHub Actions)

## 📂 โครงสร้างโปรเจค (Project Structure)
```
├── fixtures/
│   ├── baseTest.ts          # Browser setup, cookie consent และ Page Object fixtures
│   └── recordingOverlay.ts  # ป้ายชื่อเคสและ highlight ตอนบันทึกวิดีโอ
├── pages/                   # Page Object: locator, action และ assertion ของแต่ละหน้า
│   ├── basePage.ts          # พฤติกรรมที่ใช้ร่วมกัน
│   ├── mainPage.ts
│   ├── productListPage.ts
│   ├── productInfoPage.ts
│   └── basketPage.ts
├── test-data/
│   ├── testData.data.ts     # ข้อมูลสินค้าสำหรับทดสอบ
│   └── uiText.data.ts       # ข้อความ UI สำหรับ locator และ assertion
├── types/
│   └── dataType.type.ts     # TypeScript types ของข้อมูลทดสอบ
├── config/
│   └── site.ts              # BASE_URL และ helper สร้าง URL ของเว็บ
├── tests/                   # แยกตาม scenario; ไฟล์ทดสอบใช้ชื่อ *.spec.ts
├── playwright.config.ts     # Base URL, browser project และการตั้งค่า Playwright
└── package.json             # คำสั่งรันทดสอบ
```

### แนวทางเขียน Locator และ Test
- เก็บ locator ไว้ใน Page Object ของหน้านั้น และตั้งชื่อให้สื่อความหมาย เช่น `searchInput` หรือ `continueShoppingLink`
- เลือก locator ตามลำดับ: `getByRole` / `getByLabel` / `getByText` → `getByTestId` → CSS selector เมื่อไม่มีตัวเลือกที่สื่อความหมายกว่า
- ให้ไฟล์ test เรียก Page Object ตามหน้าที่ เช่น `mainPage`, `productListPage` และ `basketPage` ตามลำดับการใช้งาน เพื่อให้เห็นว่าแต่ละขั้นทำงานกับหน้าใด
- ให้ test ส่งเฉพาะข้อมูลที่เปลี่ยนตามเคส เช่น คำค้น สินค้า หรือจำนวน; expected UI text ให้ Page Object ดึงจาก `uiText.data.ts` เอง
- เก็บ locator และรายละเอียด assertion ไว้ใน Page Object; ให้ test อ่านเป็นลำดับการใช้งาน ไม่ผูกกับโครงสร้าง HTML
- ใช้ auto-wait ของ Playwright (`expect(...).toBeVisible()`, `click()`) แทน `waitForTimeout`
- แยกข้อมูลสินค้าและข้อความ UI ออกจาก test script ไว้ใน `test-data/`; ใช้ `uiText.data.ts` สำหรับข้อความที่ใช้ตรวจสอบ
- ไม่ส่งข้อความที่ใช้ตรวจ UI จาก spec เช่น heading, empty-state หรือ label; เปลี่ยนข้อความเหล่านั้นที่ `uiText.data.ts` และให้เมธอด Page Object ใช้โดยตรง

## 🛠 เครื่องมือและเทคโนโลยีที่ใช้ (Tech Stack)
- Language: TypeScript
- Test Framework: Playwright
- Design Pattern: Page Object Model (POM)
- Environment: Node.js, GitHub Actions (CI)

## ⚙️ วิธีการติดตั้งและตั้งค่า (Setup Guide)
1. Clone Repository ลงในเครื่อง. สร้างโฟลเดอร์เก็บงาน
- `mkdir somkidshop-playwright-automation`
- `cd somkidshop-playwright-automation`
2. สร้างโฟลเดอร์เก็บงาน
- `git clone https://github.com/tawan1314/somkidshop-playwright-automation.git`
2. ติดตั้ง Package และ dependencies ที่จำเป็น
- `npm install`
3. ติดตั้ง Playwright Browsers
- `npx playwright install`

## 🚀 วิธีการใช้งานและการรันเทส (Usage & Execution)
1. เชื่อมกับโทรศัพท์
**Android**
- 1.เปิด Setting > เกี่ยวกับโทรศัพท์ > ข้อมูลซอฟต์แวร์
- 2.กดที่ "หมายเลขรุ่น. จนกว่าจะขึ้นว่า "เปิดโหมดผู้พัฒนาแล้ว"
- 3.ย้อนกลับไปหน้าแรก > ทางเลือกผู้พัฒนา > เปิด "การแก้ไขข้อบกพร่อง USB"
- 4.เชื่อมโทรศัพท์กับเครื่อง
- 5.เมื่อเชื่อมแล้วมีป็อปอัพให้ยืนยัน > กดยืนยัน
2. เช็คว่าเครื่องพร้อมแล้ว
- 1.ใช้คำสั่ง `adb devices` > เลขเครื่อง และตามด้วย device
- 2.ใช้คำสั่ง `adb forward tcp:9222 localabstract:chrome_devtools_remote`
- 3.เปิด google ในโทรศัพท์
3. ใช้คำสั่งด้านล่างเพื่อรันทดสอบ
- `npm test` => รันชุดทดสอบทั้งหมด
- `npm run test:search` => รันชุดทดสอบการค้นหา
- `npm run test:cart-empty` => รันทดสอบตะกร้าว่างและลิงก์ไปเลือกสินค้า
- `npx playwright test --ui` => เปิด Playwright UI Mode สำหรับตรวจสอบและ Debug เทสแบบเห็นภาพ
- `npx playwright test --headed` => รันเทสโดยเปิดหน้าต่างเบราว์เซอร์
- `npx playwright codegen` => เปิดเครื่องมือช่วยอัดโค้ด Automation จากการคลิกหน้าเว็บ
- `npx playwright test tests/SOMKID_SC_05_add_item_basket_feature/SOMKID_ADD_BASKET_01.spec.ts` => รันไฟล์ที่ระบุ
- `$env:CI="true"; $env:RECORD_VIDEO="true"; npm test` => รันทุกเคสใน Chromium แบบ headless และบันทึกวิดีโอพร้อมป้าย action/highlight

เมื่อเปิด `RECORD_VIDEO=true` วิดีโอจะถูกแนบกับผลทดสอบแต่ละเคส และเก็บไฟล์ไว้ในโฟลเดอร์ผลลัพธ์ของ Playwright (`test-results/`). โหมดบันทึกต้องใช้ `CI=true` เพราะการอัดวิดีโอไม่รองรับ browser context ที่เชื่อมผ่าน CDP

โหมดปกติใช้ Chrome บนอุปกรณ์ที่เชื่อมผ่าน CDP (`localhost:9222`); เมื่อต้องการรัน Chromium แบบ headless ให้กำหนด `CI=true` ก่อนรัน เช่น PowerShell ใช้ `$env:CI="true"; npm test` หรือ Bash ใช้ `CI=1 npm test` ทั้งสองโหมดใช้ Pixel 5 viewport ใน CI และตั้งค่าเริ่มต้นใหม่ก่อนแต่ละ test

> **หมายเหตุ:** เทสเพิ่ม/ลบตะกร้าใช้เครื่องยนต์ G155 Plus ซึ่งมีสินค้าและแสดงปุ่ม `ใส่ตะกร้า`; สินค้า RT110 มือสองที่ใช้ในเทสค้นหาเป็นชิ้นเดียวและแสดง flow `ซื้อ / ผ่อน` แทน

## 🧪 Test Case: ตะกร้าสินค้าว่าง (SOMKID_CART_01)
- **Precondition:** เปิดเว็บไซต์ได้และไม่มีสินค้าในตะกร้า
- **Steps:** เปิด `/cart`, ตรวจสอบข้อความตะกร้าว่างและลิงก์ไปเลือกรถไถเดินตาม จากนั้นคลิกลิงก์
- **Expected result:** แสดงสถานะตะกร้าว่าง และเปิดหมวดรถไถเดินตามได้

## 🧪 Cart Test Coverage และคำแนะนำ

เคสเหล่านี้ไม่สร้างหรือส่งคำสั่งซื้อจริง การทดสอบจึงครอบคลุมการเลือกสินค้าและการจัดการตะกร้าก่อน checkout เท่านั้น

| Test case | สิ่งที่ตรวจและผลที่คาดหวัง | ผลเมื่อผ่าน |
|---|---|---|
| `SOMKID_CART_01` | ตะกร้าว่างแสดงข้อความและลิงก์ไปเลือกสินค้า; ลิงก์เปิดหมวดรถไถเดินตาม | ผ่าน |
| `SOMKID_ADD_BASKET_01` | เพิ่ม G155 Plus แล้วชื่อสินค้า จำนวน ราคา และยอดในตะกร้าถูกต้อง | ผ่าน |
| `SOMKID_CART_02` | หลังเพิ่มสินค้าแล้วโหลด `/cart` ใหม่ รายการ จำนวน และยอดยังอยู่ | ผ่าน |
| `SOMKID_REMOVE_BASKET_02` | ลบสินค้ารายชิ้นแล้วแสดงสถานะตะกร้าว่าง | ผ่าน |
| `SOMKID_REMOVE_BASKET_01` | ใช้คำสั่งล้างตะกร้าแล้วกลับสู่สถานะว่าง | ผ่าน |

หากผลจริงไม่ตรงกับผลที่คาดไว้ เคสนั้นควร fail เพื่อแจ้ง regression; เคสที่ทดสอบพฤติกรรมเชิงลบ เช่น สินค้าที่สั่งซื้อแบบชิ้นเดียวไม่มีปุ่ม `ใส่ตะกร้า` ควรผ่านเมื่อ UI ปฏิบัติตามข้อจำกัดนั้น

### แนะนำให้เพิ่มในรอบถัดไป
- เพิ่มสินค้าอย่างน้อย 2 รายการ แล้วลบเพียงรายการเดียว ตรวจว่าสินค้าและยอดของรายการที่เหลือยังถูกต้อง
- ตรวจเพิ่ม/ลดจำนวนสินค้าและการคำนวณยอดรวม เมื่อเว็บเปิดให้ปรับจำนวนในตะกร้า
- ทดสอบตะกร้าในหลายแท็บหรือหลังเปิด browser ใหม่ หากต้องการรับรองขอบเขตการคงอยู่ของข้อมูล
- ทดสอบข้อผิดพลาดเครือข่าย/สินค้าเปลี่ยนสถานะใน environment ทดสอบ โดยไม่ยิงคำสั่งซื้อจริง
- การทดสอบ checkout หรือการส่ง LINE order ควรใช้ staging หรือ mock endpoint ที่ป้องกันการสร้างออเดอร์จริง
