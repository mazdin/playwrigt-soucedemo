import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { CartPageLocators } from '../locators/CartPageLocators';

export class CartPageFunctions extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async getTitle(): Promise<string> {
        return await this.getElementText(this.page.locator(CartPageLocators.cartTitle));
    }

    async getCartItemCount(): Promise<number> {
        return await this.page.locator(CartPageLocators.cartItems).count();
    }

    async removeFirstItem() {
        await this.page.locator(CartPageLocators.removeButton).first().click();
    }

    async continueShopping() {
        await this.clickElement(this.page.locator(CartPageLocators.continueShoppingButton));
    }

    async proceedToCheckout() {
        await this.clickElement(this.page.locator(CartPageLocators.checkoutButton));
    }

    async isItemInCart(itemName: string): Promise<boolean> {
        const items = await this.page.locator(CartPageLocators.cartItemNames).allInnerTexts();
        return items.some(name => name.includes(itemName));
    }
}
