# language: pt
@desafio @api
Funcionalidade: Depósito de teste pela API
  Como aluno da academia
  Quero testar o depósito via API sem abrir o navegador
  Para praticar a automação de testes de API

  Contexto:
    Dado que fiz login pela API com o meu usuário do arquivo .env

  Cenário: Depósito com sucesso pela API
    Quando envio um depósito de 100 pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."
    E o saldo da conta aumentou 100
