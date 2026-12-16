---
sidebar_position: 5
title: Modelo de dados
description: Tabelas do banco de dados PostgreSQL do Workinhoo, relacionamentos e modelo de localização dos prestadores.
---

# Modelo de dados

Os dados do Workinhoo são armazenados no PostgreSQL 16. As tabelas são criadas pelas migrations do Laravel, na pasta `database/migrations` da API, e seguem o vocabulário do domínio em português.

## Tabelas principais

| Tabela | Descrição | Colunas principais |
| --- | --- | --- |
| `usuarios` | Pessoas cadastradas, contratadores ou prestadores | `uuid`, `nome`, `email`, `email_verified_at`, `contato`, `path_foto`, `is_prestador`, `excluido_em` |
| `prestadores` | Dados profissionais do usuário prestador | `usuario_id`, `descricao`, `instagram`, `cidade_id`, `atende_cidade_toda`, `latitude`, `longitude`, `precos_referencia`, `formas_pagamento`, `extras` |
| `categorias_servicos` | Categorias que agrupam as especialidades, com 10 registros iniciais | `nome`, `slug` |
| `especialidades` | Catálogo de serviços, com 50 registros iniciais | `nome`, `categoria_id` |
| `prestador_especialidades` | Especialidades oferecidas por cada prestador | `prestador_id`, `especialidade_id`, `preco_base`, `servicos` (JSON) |
| `estados`, `cidades` e `bairros` | Hierarquia geográfica | `uf`; `codigo_ibge` e `slug`; `latitude`, `longitude` e `ativo` |
| `prestador_bairros` | Bairros atendidos por cada prestador | `prestador_id`, `bairro_id` |
| `portfolios_prestadores` | Itens do portfólio dos prestadores | `uuid`, `prestador_id`, `titulo`, `descricao`, `categorias`, `midia_path` |
| `prestadores_orcamentos` | Solicitações de orçamento e respostas dos prestadores | `solicitante_id`, `prestador_id`, `especialidade_prestador_id`, `servico`, `descricao`, `cidade`, `bairro`, `horarios`, `anexos`, `valor`, `observacao_prestador`, `aceito`, `respondido_em`, `decidido_em`, `cancelado_em` |
| `acordos` | Orçamentos aceitos pelos contratadores | `orcamento_id`, `finalizado` |
| `recibos` | Registro dos serviços concluídos | `acordo_id`, `data_servico` |
| `avaliacoes` | Avaliações feitas pelas duas partes depois da conclusão do serviço | `solicitacao_id`, `prestador_id`, `usuario_id` (autor), `avaliado_id`, `papel_avaliado`, `nota`, `comentario`, `tags` |
| `avaliacoes_midias` e `avaliacoes_estatisticas` | Fotos das avaliações e quantidade de avaliações de cada prestador | `avaliacao_id`, `midia_path`; `prestador_id`, `qtd_avaliacoes` |
| `notificacoes` | Notificações exibidas no sistema | `id` (UUID), `usuario_id`, `solicitacao_id`, `tipo`, `titulo`, `texto`, `lida_em` |
| `email_verification_tokens` e `password_reset_tokens` | Códigos de verificação de e-mail e de recuperação de senha | `email`, `token`, `created_at` |

Além dessas, o Laravel mantém tabelas de infraestrutura para sessões, cache e fila (`sessions`, `cache` e `jobs`).

## Relacionamentos

```mermaid
erDiagram
  ESTADOS ||--o{ CIDADES : possui
  CIDADES ||--o{ BAIRROS : possui
  CIDADES ||--o{ PRESTADORES : "sede de"
  USUARIOS ||--o| PRESTADORES : "pode ser"
  PRESTADORES }o--o{ BAIRROS : atende
  PRESTADORES }o--o{ ESPECIALIDADES : oferece
  CATEGORIAS_SERVICOS ||--o{ ESPECIALIDADES : agrupa
  PRESTADORES ||--o{ PORTFOLIOS_PRESTADORES : exibe
  USUARIOS ||--o{ PRESTADORES_ORCAMENTOS : solicita
  PRESTADORES ||--o{ PRESTADORES_ORCAMENTOS : recebe
  ESPECIALIDADES ||--o{ PRESTADORES_ORCAMENTOS : "refere-se a"
  PRESTADORES_ORCAMENTOS ||--o| ACORDOS : gera
  ACORDOS ||--o| RECIBOS : gera
  PRESTADORES_ORCAMENTOS ||--o{ AVALIACOES : recebe
  USUARIOS ||--o{ AVALIACOES : escreve
  AVALIACOES ||--o{ AVALIACOES_MIDIAS : contem
  PRESTADORES ||--o| AVALIACOES_ESTATISTICAS : resume
  USUARIOS ||--o{ NOTIFICACOES : recebe
  PRESTADORES_ORCAMENTOS |o--o{ NOTIFICACOES : "referente a"
```

As relações de muitos para muitos entre prestadores e bairros e entre prestadores e especialidades são implementadas pelas tabelas associativas `prestador_bairros` e `prestador_especialidades`.

O status de uma solicitação não é gravado em uma coluna própria: ele é calculado a partir dos campos `cancelado_em`, `aceito`, `valor` e `observacao_prestador` e do campo `finalizado` do acordo, pela enumeração `StatusSolicitacao` (aguardando resposta, respondida, aceita, recusada, concluída ou cancelada).

:::note[Identificadores públicos]
Usuários, prestadores e itens de portfólio possuem, além do `id` numérico, um `uuid` gerado automaticamente na criação do registro. Esse identificador público aparece, por exemplo, nas respostas de autenticação e nas rotas de portfólio da API.
:::

## Modelo de localização

A localização é o centro da busca de prestadores. A hierarquia segue a divisão administrativa brasileira: o estado possui cidades, e cada cidade possui bairros. Cidades homônimas de estados diferentes são distinguidas pela combinação do estado com o `slug` da cidade, e cada bairro pode ser ativado ou desativado pela coluna `ativo`.

Cada bairro é representado por um único ponto central, o centroide, gravado nas colunas `latitude` e `longitude`, em vez de um polígono com os seus limites. Polígonos exigiriam dados geográficos precisos, difíceis de obter e de manter; para aproximar contratadores e prestadores, basta saber em que região o usuário está.

A busca "perto de mim" ocorre em dois passos:

1. a partir das coordenadas do usuário, o sistema calcula, pela fórmula de Haversine, a distância até o centroide de cada bairro ativo da cidade e considera o mais próximo como o bairro do usuário;
2. em seguida, seleciona os prestadores que atendem a cidade toda ou que incluíram esse bairro em `prestador_bairros`, ordenados pela distância entre a localização de referência do prestador e o usuário.

A escolha entre atender a cidade inteira ou bairros específicos é gravada na tabela `prestadores`:

```php title="database/migrations/2026_04_13_142709_create_prestadores_table.php" {8}
Schema::create('prestadores', function (Blueprint $table) {
    $table->id();
    $table->string('uuid', 36)->unique();
    $table->foreignId('usuario_id')->constrained('usuarios')->cascadeOnDelete();
    $table->longText('descricao');
    $table->string('instagram', 100)->nullable();
    $table->foreignId('cidade_id')->constrained('cidades')->cascadeOnDelete();
    $table->boolean('atende_cidade_toda')->default(false);
    $table->decimal('latitude', 10, 8)->nullable();
    $table->decimal('longitude', 10, 8)->nullable();
    $table->timestamps();
});
```

:::tip[Por que uma marcação para a cidade toda?]
Com a coluna `atende_cidade_toda`, o prestador que atende a cidade inteira não precisa ter todos os bairros vinculados. Quando novos bairros são importados, ele passa a ser encontrado neles sem nenhuma alteração no seu cadastro.
:::
