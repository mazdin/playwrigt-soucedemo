import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { LoginPageLocators } from '../locators/LoginPageLocators';

export class LoginPageFunctions extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async navigateToLogin() {
        await this.navigateTo(process.env.BASE_URL || 'https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        await this.fillText(this.page.locator(LoginPageLocators.usernameInput), username);
        await this.fillText(this.page.locator(LoginPageLocators.passwordInput), password);
        await this.clickElement(this.page.locator(LoginPageLocators.loginButton));
    }

    async getErrorMessage() {
        return await this.getElementText(this.page.locator(LoginPageLocators.errorMessage));
    }
}
