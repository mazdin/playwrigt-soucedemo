import { Page, Locator } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(url: string) {
        await this.page.goto(url);
    }

    async clickElement(locator: Locator) {
        await locator.click();
    }

    async fillText(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async getElementText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }

    async isElementVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }
}
