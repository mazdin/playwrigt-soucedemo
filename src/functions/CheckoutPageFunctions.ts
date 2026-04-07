import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { CheckoutPageLocators } from '../locators/CheckoutPageLocators';

export class CheckoutPageFunctions extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string) {
        await this.fillText(this.page.locator(CheckoutPageLocators.firstNameInput), firstName);
        await this.fillText(this.page.locator(CheckoutPageLocators.lastNameInput), lastName);
        await this.fillText(this.page.locator(CheckoutPageLocators.postalCodeInput), postalCode);
    }

    async clickContinue() {
        await this.clickElement(this.page.locator(CheckoutPageLocators.continueButton));
    }

    async clickFinish() {
        await this.clickElement(this.page.locator(CheckoutPageLocators.finishButton));
    }

    async getErrorMessage(): Promise<string> {
        return await this.getElementText(this.page.locator(CheckoutPageLocators.errorMessage));
    }

    async getTitle(): Promise<string> {
        return await this.getElementText(this.page.locator(CheckoutPageLocators.checkoutTitle));
    }

    async getSubtotalAmount(): Promise<number> {
        const text = await this.getElementText(this.page.locator(CheckoutPageLocators.summarySubtotal));
        // Format: "Item total: $29.99"
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async getTaxAmount(): Promise<number> {
        const text = await this.getElementText(this.page.locator(CheckoutPageLocators.summaryTax));
        // Format: "Tax: $2.40"
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async getTotalAmount(): Promise<number> {
        const text = await this.getElementText(this.page.locator(CheckoutPageLocators.summaryTotal));
        // Format: "Total: $32.39"
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }
}
