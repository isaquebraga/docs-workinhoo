---
sidebar_position: 2
sidebar_label: "Especificação do sistema"
title: "Especificação do Sistema"
description: "Índice da especificação do Workinhoo: requisitos, casos de uso, modelagem UML e arquitetura."
---

# Especificação do Sistema

A especificação descreve o que o Workinhoo deve fazer e como ele está organizado por dentro. Ela parte do documento de requisitos, detalha os casos de uso do processo de orçamento, modela esse processo com diagramas UML e situa as classes envolvidas na arquitetura do sistema.

A fonte destas páginas fica na pasta [`docs/`](https://github.com/quokequack/Workinhoo/tree/main/docs) do repositório principal do sistema, junto com o código. A especificação foi revisada em 16/12/2026 para corresponder ao código da branch `main` da API e do front-end, depois da integração completa das telas à API.

## Equipe

A especificação foi elaborada por:

| Integrante | GitHub |
|---|---|
| Andrezza Abreu | [dzzabreu](https://github.com/dzzabreu) |
| Isaque de Souza Braga | [isaquebraga](https://github.com/isaquebraga) |
| Maria Luísa Alaquoke | [quokequack](https://github.com/quokequack) |
| Renilson José da Silva Santos | [renilsou](https://github.com/renilsou) |

## Artefatos

| Artefato | O que contém |
|---|---|
| [Documento de requisitos](./requisitos/README.md) | Requisitos funcionais e não funcionais, restrições de escopo e regras de negócio (RN) |
| [Casos de uso](./casos-de-uso/README.md) | Detalhamento do processo de orçamento: [UC25 Solicitar orçamento](./casos-de-uso/UC25-solicitar-orcamento.md), [UC26 Responder orçamento](./casos-de-uso/UC26-responder-orcamento.md), [UC27 Aceitar orçamento](./casos-de-uso/UC27-aceitar-orcamento.md) e [UC29 Recusar orçamento](./casos-de-uso/UC29-recusar-orcamento.md) |
| [Diagrama de atividades](./diagramas/atividade/README.md) | O processo de contratação de serviço, da busca do prestador à avaliação mútua |
| [Diagramas VCP](./diagramas/vcp/README.md) | As classes de fronteira, controle e entidade de cada caso de uso |
| [Diagramas de sequência](./diagramas/sequencia/README.md) e [de comunicação](./diagramas/comunicacao/README.md) | A troca de mensagens entre as classes nos quatro casos de uso |
| [Diagrama de pacotes](./arquitetura/diagrama-de-pacotes.md) | Os pacotes do sistema e do diretório `app` da API |
| [Classes e interfaces](./arquitetura/classes-e-interfaces.md) | As classes e interfaces da API e do front-end |
| [Padrão MVC e frameworks](./arquitetura/mvc-e-framework.md) | Como o Laravel 13 (API) e o Vue.js 3 (front-end) aplicam o MVC |

O [documento de requisitos](./requisitos/README.md) é a base dos casos de uso e da modelagem: ele define os requisitos funcionais e não funcionais e as regras de negócio (RN) citadas nos casos de uso e nos diagramas.

## Como os artefatos se relacionam

```mermaid
flowchart LR
    REQ["Documento de requisitos<br/>RF, RNF e RN"] --> UC["Casos de uso<br/>UC25, UC26, UC27 e UC29"]
    REQ --> ATV["Diagrama de atividades<br/>contratação de serviço"]
    UC --> VCP["Diagramas VCP"]
    UC --> SEQ["Diagramas de sequência"]
    SEQ <-->|"equivalentes"| COM["Diagramas de comunicação"]
    VCP --> SEQ
    VCP --> ARQ["Arquitetura<br/>pacotes, classes e MVC"]
```

Os casos de uso detalham o processo de orçamento, que é o centro do diagrama de atividades. As VCPs identificam as classes que realizam cada caso de uso, e os diagramas de sequência e de comunicação mostram a colaboração entre essas classes. A arquitetura situa as mesmas classes nos pacotes do sistema e no padrão MVC do framework.
