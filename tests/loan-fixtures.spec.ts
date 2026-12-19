import { test, expect } from '../fixtures/loan.fixture';

test('Оформление заявки на кредит (POM + фикстура)', async ({ loanPage }) => {
    await loanPage.applyForLoan('1000', '12', 'user', 'pass123');
    await loanPage.expectSuccess();
});

test('Отображение замоканного платежа (мок в фикстуре)', async ({ mockedPaymentPage, page }) => {
    await mockedPaymentPage.amountInput.fill('5000');
    await expect(page.getByText('999.99 €')).toBeVisible();
});