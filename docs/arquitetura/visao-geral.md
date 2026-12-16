---
sidebar_position: 1
sidebar_label: Visão geral
title: Visão geral da arquitetura
description: Componentes do Workinhoo, tecnologias utilizadas, organização do código e dos repositórios.
---

# Visão geral da arquitetura

O Workinhoo segue uma arquitetura cliente-servidor. O front-end é uma aplicação de página única (SPA) executada no navegador, que consome uma API REST responsável pelas regras de negócio e pelo acesso ao banco de dados, cujas tabelas estão descritas no [modelo de dados](./modelo-de-dados.md). O diagrama a seguir apresenta os componentes e a comunicação entre eles.

```mermaid
flowchart LR
  U[Usuário] --> F["Front-end<br/>Vue 3 e Vite"]
  F -->|HTTP/JSON| A["API REST<br/>Laravel 13<br/>PHP 8.4"]
  A --> B[("PostgreSQL 16")]
  A -->|fila| E[Envio de e-mails]
  A -.->|carga de cidades| I[API do IBGE]
  A -.->|busca por CEP| V[ViaCEP]
  A -.->|bairro pelo GPS| G[Serviço de geocodificação]
  U -.->|negociação| W[WhatsApp]
```

## Componentes

| Componente | Tecnologias | Responsabilidade |
| --- | --- | --- |
| Front-end | Vue 3, TypeScript, Vite, Pinia, Vue Router, Axios e Leaflet | Telas, navegação, chamadas à API e mapa para a localização do prestador. |
| API | Laravel 13, PHP 8.4 e Laravel Sanctum | Regras de negócio, autenticação, autorização, validação dos dados, notificações e envio de e-mails. |
| Servidor web | Nginx | Recebe as requisições na porta 8000 e as encaminha ao PHP-FPM. |
| Banco de dados | PostgreSQL 16 | Persistência de usuários, prestadores, localidades, orçamentos, acordos, recibos, avaliações e notificações. |
| Fila | Laravel Queue, com driver `database` | Processamento assíncrono dos e-mails. |

## Organização do código da API

A API separa o código por responsabilidade e mantém o vocabulário do domínio em português:

- `app/Http/Controllers`: recebem as requisições e devolvem as respostas; o processo de orçamento fica no `IntegracaoOrcamentoController`;
- `app/Http/Requests`: validam os dados de entrada;
- `app/Http/Resources`: convertem os modelos na representação JSON devolvida ao front-end;
- `app/Actions`: executam cada caso de uso, como `CriaPrestador`, `BuscaPrestadores` e `CriaAvaliacao`;
- `app/Services`: coordenam operações compostas e as integrações com o IBGE, o ViaCEP e a geocodificação;
- `app/DTO`: transportam os dados entre as camadas;
- `app/Models` e `app/Enums`: representam as tabelas do banco de dados e o status das solicitações;
- `app/Policies`: autorizam o acesso às solicitações, aos acordos e aos portfólios;
- `app/Observers`: geram as notificações quando uma solicitação, um acordo ou uma avaliação muda;
- `app/Events`, `app/Listeners` e `app/Mail`: disparam e montam os e-mails.

A organização completa em pacotes, com as dependências entre eles, está no [diagrama de pacotes](./diagrama-de-pacotes.md), e a aplicação do padrão MVC pelo Laravel e pelo Vue.js está descrita em [Padrão MVC e frameworks](./mvc-e-framework.md).

A qualidade do código é verificada a cada envio à branch principal por um workflow de integração contínua, que executa o Laravel Pint (padrão de formatação), o PHPStan (análise estática) e o Pest (testes automatizados).

## Autenticação

:::info[Sessão em vez de token]
A API utiliza o Laravel Sanctum no modo de autenticação para SPA. A sessão fica em um cookie HTTP-only, inacessível ao JavaScript, e as requisições que alteram dados exigem um token CSRF, que o front-end obtém em `/sanctum/csrf-cookie` antes do login.
:::

## Repositórios

O repositório principal reúne a API e o front-end como submódulos do Git:

```ini title=".gitmodules"
[submodule "workinhoo-api"]
	path = workinhoo-api
	url = https://github.com/igorrochap/workinhoo-api
[submodule "workinhoo-front"]
	path = workinhoo-front
	url = https://github.com/igorrochap/workinhoo-front
```

Quando a branch principal de um submódulo recebe um novo commit, um workflow do GitHub Actions envia um evento ao repositório principal, que atualiza automaticamente a referência do submódulo. Na API, esse aviso só ocorre depois que a integração contínua é concluída com sucesso.

## Implantação

A API e o front-end são publicados na Vercel como contêineres, a partir dos arquivos `Dockerfile.vercel` de cada repositório; na API, o `vercel.json` encaminha todas as rotas ao contêiner. O front-end também possui um `Caddyfile` para servir os arquivos estáticos gerados pelo Vite. A API mantém o `Dockerfile` da aplicação, um `Dockerfile.worker` para o processamento da fila e o script de inicialização da plataforma Railway, na pasta `railway/`.
