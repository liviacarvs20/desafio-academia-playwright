# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`

## Cenários do desafio

### Cenário de tela
1. Login com o usuário e senha que estão no `.env`
2. Acessar o modulo "Banco QA"
3. Preencher o campo de depósito com o valor R$ 100
4. Clicar em adicionar saldo
5. Validar a mensagem: "Saldo adicionado com sucesso."

### Cenário de API
1. Login pela API utilizando as credenciais que estão no `.env`
2. Obter a autenticação pelo accessToken
3. Depósito de R$ 100 com autenticação Bearer
4. Validar o status HTTP 201
5. Validação da mensagem "Saldo adicionado com sucesso."

## Execução dos cenários do desafio
Para executar os cenários marcados com a `tag @desafio`: `npm.cmd test -- --grep '@desafio'`
Para abrir o relatório HTML: `npx.cmd playwright show-report`

### Execução do cenário de tela
Para executar apenas o cenário de tela: `npm.cmd test -- banco.feature --grep 'Saldo adicionado a conta'` 

### Execução do cenário de API
Para executar apenas o cenário de API: `npm.cmd test -- api.feature --grep '@desafio'`

