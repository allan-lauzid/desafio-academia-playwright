import { When, Then } from '../support/bdd.js';
import { BancoQAPage } from '../pages/BancoQAPage.js';
import { expect } from '@playwright/test';

When('acesso o Banco QA', async ({ page }) => {
    const bancoQAPage = new BancoQAPage(page);
    await bancoQAPage.acessar();
});

When('faço um depósito de {string}', async ({ page }, valor) => {
    const bancoQAPage = new BancoQAPage(page);
    await bancoQAPage.fazerDeposito(valor);
});

Then('o sistema mostra a mensagem {string}', async ({ page }, valor) => {
    await expect(page.getByText(valor)).toBeVisible();
});