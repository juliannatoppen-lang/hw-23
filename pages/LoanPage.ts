import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoanPage extends BasePage {
    readonly amountInput = this.page.getByTestId('id-small-loan-calculator-field-amount');
    readonly periodSelect = this.page.getByTestId('ib-small-loan-calculator-field-period');
    readonly applyBtn = this.page.getByTestId('id-small-loan-calculator-field-apply');
    readonly usernameInput = this.page.getByTestId('login-popup-username-input');
    readonly passwordInput = this.page.getByTestId('login-popup-password-input');
    readonly continueBtn = this.page.getByTestId('login-popup-continue-button');
    readonly finalOkBtn = this.page.getByTestId('final-page-continue-button');

    async applyForLoan(amount: string, period: string, user: string, pass: string) {
        await this.amountInput.fill(amount);
        await this.periodSelect.selectOption(period);
        await this.applyBtn.click();
        await this.usernameInput.fill(user);
        await this.passwordInput.fill(pass);
        await this.continueBtn.click();
    }

    async expectSuccess() {
        await expect(this.finalOkBtn).toBeVisible();
    }
}