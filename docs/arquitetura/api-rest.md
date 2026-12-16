---
sidebar_position: 6
title: API REST
description: Endpoints da API do Workinhoo, autenticação por sessão, políticas de acesso e fluxo de orçamento.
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

As rotas marcadas com "Sim" na coluna Sessão exigem o usuário autenticado; sem sessão, a API responde 401. As ações sobre uma solicitação, um acordo ou um item de portfólio também passam pelas políticas de acesso (`Policies`), que respondem 403 quando o usuário não participa do recurso.

### Cadastro, autenticação e conta

| Método | Rota | Sessão | Descrição |
| --- | --- | --- | --- |
| GET | `/sanctum/csrf-cookie` | Não | Obtém o cookie CSRF. |
| POST | `/api/signup` | Não | Cria o usuário e, quando for o caso, o perfil de prestador. |
| POST | `/api/auth/login` | Não | Inicia a sessão. |
| POST | `/api/auth/email/verificacao` | Não | Envia um novo código de verificação de e-mail. |
| POST | `/api/auth/email/verificar` | Não | Valida o código e confirma o e-mail. |
| GET | `/api/auth/me` | Sim | Retorna o usuário autenticado. |
| POST | `/api/auth/logout` | Sim | Encerra a sessão. |
| POST | `/api/prestadores` | Sim | Transforma o contratador autenticado em prestador. |
| GET | `/api/perfil/prestador` | Sim | Retorna o perfil profissional do prestador autenticado. |
| GET | `/api/perfil/resumo` | Sim | Retorna os números do contratador: solicitações, serviços em andamento e concluídos e avaliações recebidas. |
| PUT | `/api/perfil/usuario` | Sim | Altera o nome e o telefone. |
| PUT | `/api/perfil/email` | Sim | Altera o e-mail. |
| POST | `/api/perfil/foto` | Sim | Substitui a foto de perfil. |
| PUT | `/api/perfil/senha` | Sim | Altera a senha, mediante a senha atual. |
| PUT | `/api/perfil/prestador` | Sim | Altera os dados profissionais: descrição, Instagram, cidade, bairros e localização. |
| PUT | `/api/perfil/prestador/servicos` | Sim | Altera as especialidades, os serviços com preço, os preços de referência, os extras e as formas de pagamento. |
| DELETE | `/api/perfil` | Sim | Exclui a conta, mediante a senha. |
| GET | `/api/usuarios/{usuario}/foto` | Não | Retorna a foto de perfil de um usuário. |

### Recuperação de senha

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/recuperar-senha/enviar-codigo` | Envia o código de recuperação para o e-mail informado. |
| POST | `/recuperar-senha/validar` | Valida o código recebido. |
| POST | `/recuperar-senha/alterar` | Grava a nova senha. |

### Catálogos e localização

| Método | Rota | Sessão | Descrição |
| --- | --- | --- | --- |
| GET | `/api/cidades` | Não | Lista as cidades de uma UF, informada no parâmetro `uf`. |
| GET | `/api/bairros` | Não | Lista os bairros da cidade informada no parâmetro `cidade`. |
| GET | `/api/bairros/proximo` | Não | Identifica o bairro mais próximo das coordenadas informadas. |
| GET | `/api/especialidades` | Não | Lista as especialidades. |
| GET | `/api/categorias-servicos` | Não | Lista as categorias de serviço com as suas especialidades. |

### Prestadores e busca

| Método | Rota | Sessão | Descrição |
| --- | --- | --- | --- |
| GET | `/api/prestadores` | Não | Busca paginada de prestadores por termo, especialidade, categoria, cidade, bairro, CEP ou localização, com ordenação por nota, avaliações, preço ou distância. |
| GET | `/api/prestadores/top-10` | Não | Lista os dez prestadores com as melhores notas, com os mesmos filtros da busca. |
| GET | `/api/prestadores/destaques` | Não | Lista os prestadores em destaque da tela inicial. |
| GET | `/api/prestadores/{prestador}` | Não | Retorna o perfil público do prestador, com especialidades, área atendida, portfólio e avaliações. |
| GET | `/api/prestadores/{prestador}/foto` | Não | Retorna a foto do prestador. |
| GET | `/api/prestadores/{prestador}/portfolio/{portfolio}/midia` | Não | Retorna a mídia de um item do portfólio. |

### Portfólio

Todas as rotas de portfólio exigem sessão ativa, e as alterações só são permitidas ao prestador dono do item.

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/prestadores/{prestador}/portfolios` | Lista o portfólio do prestador. |
| POST | `/api/prestadores/{prestador}/portfolios` | Adiciona um item com descrição e mídia: imagem ou vídeo MP4 de até 10 MB. |
| GET | `/api/portfolios/{portfolio}` | Exibe um item do portfólio. |
| PUT | `/api/portfolios/{portfolio}` | Altera a descrição e, opcionalmente, a mídia de um item. |
| PATCH | `/api/portfolios/{portfolio}/foto` | Substitui a mídia de um item. |
| DELETE | `/api/portfolios/{portfolio}/foto` | Remove a mídia de um item. |
| DELETE | `/api/portfolios/{portfolio}` | Exclui um item. |

### Orçamentos

Todas as rotas de orçamento exigem sessão ativa e são atendidas pelo `IntegracaoOrcamentoController`. As respostas trazem a solicitação completa, com o status calculado, as partes, a resposta do prestador e as avaliações.

| Método | Rota | Quem pode usar | Descrição |
| --- | --- | --- | --- |
| GET | `/api/orcamentos` | Contratador e prestador | Lista as solicitações do usuário; o parâmetro `papel` (`contratador` ou `prestador`) filtra as enviadas ou as recebidas. |
| GET | `/api/orcamentos/{solicitacao}` | As duas partes | Exibe uma solicitação. |
| GET | `/api/orcamentos/{solicitacao}/anexos/{indice}` | As duas partes | Retorna um anexo da solicitação. |
| POST | `/api/orcamentos/nova-solicitacao` | Contratador | Registra a solicitação, com até 5 anexos, e avisa o prestador por e-mail e no sistema. |
| POST | `/api/orcamentos/nova-resposta` | Prestador destinatário | Registra o valor e a observação do prestador e avisa o contratador. |
| POST | `/api/orcamentos/aceitar/{idSolicitacao}` | Contratador | Aceita o orçamento e cria o acordo. |
| PUT | `/api/orcamentos/recusar/{idSolicitacao}` | Contratador | Recusa o orçamento. |
| PUT | `/api/orcamentos/cancelar/{idSolicitacao}` | Contratador | Cancela a solicitação enquanto ela não tem decisão. |
| POST | `/api/orcamentos/finalizar/{idSolicitacao}` | Prestador destinatário | Marca o serviço como concluído e gera o recibo. |
| GET | `/api/orcamentos/redirect/{idSolicitacao}` | As duas partes | Redireciona para a conversa no WhatsApp com a outra parte, depois do aceite; com `formato=json`, devolve o endereço em JSON. |
| GET | `/api/orcamentos/minhas-solicitacoes` | Contratador | Lista as solicitações do contratador no formato resumido da primeira versão da API. |

### Recibos, avaliações e notificações

| Método | Rota | Sessão | Descrição |
| --- | --- | --- | --- |
| GET | `/api/recibos/{recibo}` | Sim | Exibe o recibo de um serviço concluído. |
| POST | `/api/acordos/{acordo}/finalizar` | Sim | Finaliza um acordo e gera o recibo, rota mantida da primeira versão da API. |
| POST | `/api/avaliacoes` | Sim | Registra a avaliação de uma das partes sobre um serviço concluído, com nota de 1 a 5, texto e etiquetas. |
| GET | `/api/avaliacoes/recebidas` | Sim | Lista as avaliações recebidas pelo usuário; o parâmetro `como` filtra pelo papel. |
| GET | `/api/prestadores/{prestador}/avaliacao-pendente` | Sim | Informa se o contratador tem um serviço concluído com o prestador ainda sem avaliação. |
| POST | `/api/prestadores/{prestador}/avaliacoes` | Sim | Registra uma avaliação com mídias, rota mantida da primeira versão da API. |
| GET | `/api/avaliacoes/{avaliacao}/midias/{midia}` | Não | Retorna uma mídia de avaliação. |
| GET | `/api/notificacoes` | Sim | Lista as notificações do usuário. |
| PUT | `/api/notificacoes/lidas` | Sim | Marca notificações como lidas. |

:::tip[Documentação interativa]
Em ambiente local (`APP_ENV=local`), a documentação gerada pelo pacote Scramble, disponível em `/docs/api`, mostra os parâmetros e as respostas de cada rota.
:::

## Fluxo de orçamento

O diagrama de sequência a seguir mostra como as rotas de orçamento se combinam, desde a solicitação até a avaliação mútua, descrita do ponto de vista do usuário no guia [Solicitar orçamentos](../guia-do-usuario/orcamentos.md).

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
  P->>A: POST /api/orcamentos/finalizar/{id}
  A->>A: Finaliza o acordo e gera o recibo
  C->>A: POST /api/avaliacoes
  P->>A: POST /api/avaliacoes
```

Os diagramas de sequência de cada caso de uso, com as classes da API que participam de cada etapa, estão em [Diagramas de sequência](../diagramas/sequencia/README.md).

:::danger[Arquivo .env]
O arquivo `.env` contém a chave da aplicação (`APP_KEY`) e as credenciais do banco de dados e do servidor de e-mail. Ele nunca deve ser versionado nem compartilhado; novas variáveis devem ser documentadas no `.env.example`.
:::
