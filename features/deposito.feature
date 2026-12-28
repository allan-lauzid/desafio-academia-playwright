# language: pt
@desafio
Funcionalidade: Depósito de teste
  Como aluno da academia
  Quero adicionar saldo à minha conta no Banco QA
  Para praticar a automação de um depósito

  Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env

  Cenário: Depósito feito com sucesso
    Quando acesso o Banco QA
    E faço um depósito de "100,00"
    Então o sistema mostra a mensagem "Saldo adicionado com sucesso."
