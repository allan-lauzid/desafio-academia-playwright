# Desafio Academia Playwright — Depósito no Banco QA

Projeto desenvolvido durante a Academia de Quality Engineering da Accenture, aplicando os conhecimentos adquiridos nas aulas de Playwright e Cucumber, entre 17 e 22 de dezembro de 2026.

O desafio consiste em automatizar o depósito bancário na plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/), tanto pela interface quanto pela API. O projeto também mantém os testes realizados durante as aulas.

## Como rodar

É necessário ter o Node.js 20.12 ou superior instalado.

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Crie uma conta na plataforma.
4. Copie o `.env.example` para `.env` e preencha as variáveis `USUARIO_EMAIL` e `USUARIO_SENHA`.

| Comando | Descrição |
|---|---|
| `npm test` | Rodar todos os testes |
| `npm run test:headed` | Rodar com o navegador aberto |
| `npm test -- --grep "@desafio"` | Rodar apenas os testes do desafio |
| `npm run report` | Abrir o relatório |

## Dificuldades durante o desafio

- Recebia um erro 503 ao realizar um depósito pelo Swagger. Identifiquei que estava utilizando um formato numérico inadequado no JSON.
- Como havia vários botões com o nome "Acessar", utilizei o texto do card para localizar o botão correspondente, sem recorrer ao `testid`.
- Utilizei o `npx bddgen` para identificar steps que não estavam sendo reconhecidos.
- Consultei os exemplos desenvolvidos em aula para resolver problemas relacionados ao uso do `page`.
- A feature da API, ainda incompleta, impedia a execução dos testes da interface. Isolei temporariamente essa feature para continuar o desenvolvimento.
- Utilizei o contexto compartilhado (`ctx.token`) para passar o token entre os steps da API.
- Alguns erros ocorreram porque eu havia esquecido de salvar os arquivos.

## O que aprendi

- Uma das minhas principais dificuldades foi entender a relação entre as features e os steps, principalmente até que ponto era necessário detalhar um cenário em Gherkin para que o teste funcionasse.

- Inicialmente, descrevia separadamente ações como preencher campos e clicar em botões. Durante o desenvolvimento, compreendi que esses detalhes poderiam ficar no Page Object, chamado pelos steps, sem precisar aparecer na feature.

- Isso me ajudou a entender melhor a separação de responsabilidades entre features, steps e Page Objects.

- Também percebi a importância de manter a correspondência entre as frases em Gherkin e as definições dos steps, além de reaproveitar os steps desenvolvidos em aula sempre que possível.

- Outro aprendizado foi utilizar as mensagens de erro para investigar os problemas antes de modificar o código.