export class BancoQAPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessarBancoQA = page.locator('.module-card', { hasText: 'Banco QA' }).getByRole('button');
    this.campoValor = page.getByLabel('Valor do depósito');
    this.botaoAdicionar = page.getByRole('button', { name: 'Adicionar saldo' });
  }

  async acessar() {
    await this.botaoAcessarBancoQA.click();
  }

  async fazerDeposito(valor) {
    await this.campoValor.fill(valor);
    await this.botaoAdicionar.click();
  }
}