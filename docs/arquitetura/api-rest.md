---
sidebar_position: 6
title: API REST
description: Endpoints da API do Workinhoo, autenticação por sessão e fluxo de orçamento.
---

# API REST

A API do Workinhoo responde em `http://localhost:8000` no ambiente local e troca dados no formato JSON. As rotas estão definidas nos arquivos `routes/api.php`, `routes/auth.php` e `routes/web.php` do repositório `workinhoo-api`, e as tabelas manipuladas por elas estão descritas no [modelo de dados](./modelo-de-dados.md).

## Autenticação

O front-end mantém a sessão por cookies. Antes do login, ele solicita o cookie CSRF em `/sanctum/csrf-cookie` e, a partir daí, envia o token em todas as requisições que alteram dados. O cliente HTTP do front-end é configurado para isso:

```ts title="workinhoo-front/src/services/api.ts" {5-6}
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
})

export default api
```

O login recebe o e-mail no campo `credencial`:

```json title="POST /api/auth/login - corpo da requisição"
{
  "credencial": "usuario@email.com",
  "senha": "sua-senha"
}
```

:::warning[Testes com Insomnia ou Postman]
Essas ferramentas não enviam o cabeçalho `Origin` automaticamente, e sem ele o Sanctum não inicia a sessão. Inclua `Origin: http://localhost` em todas as requisições e copie o valor do cookie `XSRF-TOKEN`, já decodificado, para o cabeçalho `X-XSRF-TOKEN`.
:::

## Endpoints

### Cadastro, autenticação e catálogos

| Método | Rota                          | Sessão | Descrição                                                   |
| ------ | ----------------------------- | ------ | ----------------------------------------------------------- |
| GET    | `/sanctum/csrf-cookie`        | Não    | Obtém o cookie CSRF.                                        |
| POST   | `/api/signup`                 | Não    | Cria o usuário e, quando for o caso, o perfil de prestador. |
| POST   | `/api/auth/login`             | Não    | Inicia a sessão.                                            |
| POST   | `/api/auth/email/verificacao` | Não    | Envia um novo código de verificação de e-mail.              |
| POST   | `/api/auth/email/verificar`   | Não    | Valida o código e confirma o e-mail.                        |
| GET    | `/api/auth/me`                | Sim    | Retorna o usuário autenticado.                              |
| POST   | `/api/auth/logout`            | Sim    | Encerra a sessão.                                           |
| GET    | `/api/cidades`                | Não    | Lista as cidades de uma UF, informada no parâmetro `uf`.    |
| GET    | `/api/bairros`                | Não    | Lista os bairros da cidade informada no parâmetro `cidade`. |
| GET    | `/api/especialidades`         | Não    | Lista as especialidades.                                    |

### Recuperação de senha

| Método | Rota                             | Descrição                                              |
| ------ | -------------------------------- | ------------------------------------------------------ |
| POST   | `/recuperar-senha/enviar-codigo` | Envia o código de recuperação para o e-mail informado. |
| POST   | `/recuperar-senha/validar`       | Valida o código recebido.                              |
| POST   | `/recuperar-senha/alterar`       | Grava a nova senha.                                    |

### Portfólio

Todas as rotas de portfólio exigem sessão ativa.

| Método | Rota                                      | Descrição                                                                 |
| ------ | ----------------------------------------- | ------------------------------------------------------------------------- |
| GET    | `/api/prestadores/{prestador}/portfolios` | Lista o portfólio do prestador.                                           |
| POST   | `/api/prestadores/{prestador}/portfolios` | Adiciona um item com descrição e mídia: imagem ou vídeo MP4 de até 10 MB. |
| GET    | `/api/portfolios/{portfolio}`             | Exibe um item do portfólio.                                               |
| PUT    | `/api/portfolios/{portfolio}`             | Altera a descrição e, opcionalmente, a mídia de um item.                  |
| PATCH  | `/api/portfolios/{portfolio}/foto`        | Substitui a mídia de um item.                                             |
| DELETE | `/api/portfolios/{portfolio}/foto`        | Remove a mídia de um item.                                                |
| DELETE | `/api/portfolios/{portfolio}`             | Exclui um item.                                                           |

### Orçamentos

| Método | Rota                                       | Descrição                                                             |
| ------ | ------------------------------------------ | --------------------------------------------------------------------- |
| POST   | `/api/orcamentos/nova-solicitacao`         | Registra uma solicitação de orçamento e avisa o prestador por e-mail. |
| POST   | `/api/orcamentos/nova-resposta`            | Registra o valor e a observação do prestador e avisa o contratador.   |
| POST   | `/api/orcamentos/aceitar/{idSolicitacao}`  | Aceita o orçamento e cria o acordo.                                   |
| PUT    | `/api/orcamentos/recusar/{idSolicitacao}`  | Recusa o orçamento.                                                   |
| GET    | `/api/orcamentos/redirect/{idSolicitacao}` | Redireciona para a conversa com o prestador no WhatsApp.              |

:::note[Módulo em desenvolvimento]
As rotas de orçamento ainda estão em desenvolvimento e podem mudar. Em ambiente local (`APP_ENV=local`), a documentação interativa gerada pelo pacote Scramble, disponível em `/docs/api`, reflete o estado atual das rotas.
:::

## Fluxo de orçamento

O diagrama de sequência a seguir mostra como as rotas de orçamento se combinam, desde a solicitação até a conversa pelo WhatsApp, descrita do ponto de vista do usuário no guia [Solicitar orçamentos](../guia-do-usuario/orcamentos.md).

```mermaid
sequenceDiagram
  actor C as Contratador
  participant A as API
  actor P as Prestador
  C->>A: POST /api/orcamentos/nova-solicitacao
  A-->>P: E-mail de nova solicitação
  P->>A: POST /api/orcamentos/nova-resposta
  A-->>C: E-mail com a resposta
  C->>A: POST /api/orcamentos/aceitar/{id}
  A->>A: Cria o acordo
  C->>A: GET /api/orcamentos/redirect/{id}
  A-->>C: Redireciona para wa.me
  C->>P: Conversa pelo WhatsApp
```

Os diagramas de sequência de cada caso de uso, com as classes da API que participam de cada etapa, estão em [Diagramas de sequência](../diagramas/sequencia/README.md).

:::danger[Arquivo .env]
O arquivo `.env` contém a chave da aplicação (`APP_KEY`) e as credenciais do banco de dados e do servidor de e-mail. Ele nunca deve ser versionado nem compartilhado; novas variáveis devem ser documentadas no `.env.example`.
:::
