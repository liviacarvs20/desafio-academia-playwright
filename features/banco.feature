# language: pt
@desafio
Funcionalidade: Depósito de valor na conta
Como usuário autenticado
Quero depositar R$ 100 na minha conta
Para adicionar ao saldo

Contexto:
Dado que acesso a plataforma
E faço login com o meu usuário do arquivo .env
E acesso o módulo Banco QA

Cenário: Saldo adicionado a conta
Quando preencho no campo valor do depósito com R$ 100
E clico em adicionar saldo
Então vejo a mensagem esperada "Saldo adicionado com sucesso."


