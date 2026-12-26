import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';

Given('acesso o módulo Banco QA', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrir();
});

When('preencho no campo valor do depósito com R$ 100', async ({ page }) => {
    const bancoPage = new BancoPage(page);
    await bancoPage.preencher(100);

});

When('clico em adicionar saldo', async ({ page }) => {
    const bancoPage = new BancoPage(page);
    await bancoPage.adicionar();
});

Then('vejo a mensagem esperada "Saldo adicionado com sucesso."', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await expect(bancoPage.mensagemConfirmacao).toHaveText("Saldo adicionado com sucesso.");
});
