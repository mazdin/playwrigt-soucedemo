import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { InventoryPageLocators } from '../locators/InventoryPageLocators';

export class InventoryPageFunctions extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async getTitle() {
        return await this.getElementText(this.page.locator(InventoryPageLocators.inventoryTitle));
    }

    async logout() {
        await this.clickElement(this.page.locator(InventoryPageLocators.burgerMenu));
        await this.page.waitForSelector(InventoryPageLocators.logoutLink, { state: 'visible' });
        await this.clickElement(this.page.locator(InventoryPageLocators.logoutLink));
    }

    async resetAppState() {
        await this.clickElement(this.page.locator(InventoryPageLocators.burgerMenu));
        await this.page.waitForSelector(InventoryPageLocators.resetAppStateLink, { state: 'visible' });
        await this.clickElement(this.page.locator(InventoryPageLocators.resetAppStateLink));
        // Tutup sidebar menggunakan tombol close (X) — menghindari overlay yang menghalangi klik
        await this.page.locator('#react-burger-cross-btn').click();
        await this.page.waitForSelector('.bm-menu-wrap', { state: 'hidden' });
    }

    async addItemToCart(itemName: string) {
        await this.page.locator(InventoryPageLocators.addToCartButton(itemName)).click();
    }

    async removeItemFromCart(itemName: string) {
        await this.page.locator(InventoryPageLocators.removeButton(itemName)).click();
    }

    async getCartBadgeCount(): Promise<number> {
        const badge = this.page.locator(InventoryPageLocators.cartBadge);
        const visible = await badge.isVisible();
        if (!visible) return 0;
        return parseInt(await badge.innerText(), 10);
    }

    async isCartBadgeVisible(): Promise<boolean> {
        return await this.page.locator(InventoryPageLocators.cartBadge).isVisible();
    }

    async navigateToCart() {
        await this.clickElement(this.page.locator(InventoryPageLocators.cartIcon));
    }

    async sortProducts(option: string) {
        await this.page.locator(InventoryPageLocators.sortDropdown).selectOption({ label: option });
    }

    async getFirstProductName(): Promise<string> {
        return await this.page.locator(InventoryPageLocators.inventoryItemNames).first().innerText();
    }

    async getFirstProductPrice(): Promise<string> {
        return await this.page.locator(InventoryPageLocators.firstProductPrice).first().innerText();
    }

    async getAllProductImages() {
        return await this.page.locator(InventoryPageLocators.inventoryItemImages).all();
    }

    async clickProductByName(productName: string) {
        await this.page.locator(InventoryPageLocators.inventoryItemNames)
            .filter({ hasText: productName })
            .click();
    }
}
