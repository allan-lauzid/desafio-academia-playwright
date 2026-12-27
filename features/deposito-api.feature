# language: pt
@desafio @api
Funcionalidade: Depósito de teste pela API
  Como aluno da academia
  Quero testar o depósito via API sem abrir o navegador
  Para praticar a automação de testes de API

  Contexto:
    Dado que cadastrei um email e senha na API aatravés do arquivo .env
    
  Cenário: Depósito com sucesso pela API
    Quando envio um depósito de "100" pela API
    E a API mostra na tela o status '201'
    E a resposta contém a mensagem "Saldo adicionado com sucesso."
    Então o saldo da conta aumenta "100" do seu valor original