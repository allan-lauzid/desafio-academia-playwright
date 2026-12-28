import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';
import { expect } from '@playwright/test';

Given('que fiz login pela API com o meu usuário do arquivo .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
});

When('envio um depósito de {int} pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor);
  ctx.corpo = await ctx.resposta.json();
});

Then('aparece a mensagem {string}', async ({ ctx }, valor) => {
  await expect(ctx.corpo.message).toBe(valor);
});