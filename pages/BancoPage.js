export class BancoPage {
  constructor(page) {
    this.page = page; 
    this.botaoBancoQA = page.getByTestId('module-btn-banking');
    this.campoDeposito = page.getByLabel('Valor do depósito');
    this.botaoAdicionarSaldo = page.getByRole('button', {name: 'Adicionar saldo'});
    this.mensagemConfirmacao = page.getByTestId('banking-feedback');
    
  }
    async abrir() {
    await this.botaoBancoQA.click();
  }
  async preencher(valor) {
    await this.campoDeposito.fill(String(valor));
}
  async adicionar() {
    await this.botaoAdicionarSaldo.click();
  }
}