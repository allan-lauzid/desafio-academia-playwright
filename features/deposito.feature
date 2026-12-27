# language: pt
@desafio
Funcionalidade: Depósito de teste
  Como aluno da academia
  Quero adicionar saldo à minha conta no Banco QA
  Para praticar a automação de um depósito

  Contexto:
    Dado que acesso a plataforma

  Cenário: Depósito com sucesso
    Quando faço login com o meu usuário do arquivo .env
    E acesso o Banco QA
    E acesso o campo 'Adicionar Saldo'
    E digito o saldo de "100,00"
    E clico em 'Adicionar saldo'
    Então vejo a mensagem "Saldo adicionado com sucesso."