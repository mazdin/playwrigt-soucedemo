import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { ProductPageLocators } from '../locators/ProductPageLocators';

export class ProductPageFunctions extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async getProductTitle(): Promise<string> {
        return await this.getElementText(this.page.locator(ProductPageLocators.productTitle));
    }

    async backToProducts() {
        await this.clickElement(this.page.locator(ProductPageLocators.backToProductsButton));
    }

    async isProductImageVisible(): Promise<boolean> {
        return await this.isElementVisible(this.page.locator(ProductPageLocators.productImage));
    }
}
