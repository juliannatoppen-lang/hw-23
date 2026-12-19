import { test as base, Page } from '@playwright/test';
import { LoanPage } from '../pages/LoanPage';

type Fixtures = {
    loanPage: LoanPage;
    mockedPaymentPage: LoanPage;
};

const openLoanPage = async (page: Page) => {
    const loanPage = new LoanPage(page);
    await loanPage.open();
    return loanPage;
};

export const test = base.extend<Fixtures>({
    loanPage: async ({ page }, use) => use(await openLoanPage(page)),

    mockedPaymentPage: async ({ page }, use) => {
        await page.route('**/api/loan-calc*', (route) =>
            route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ paymentAmountMonthly: 999.99 }),
            })
        );
        await use(await openLoanPage(page));
    },
});

export { expect } from '@playwright/test';