---
sidebar_position: 2
sidebar_label: "Especificação do projeto (AV2)"
title: "Especificação do Projeto do Sistema (AV2)"
description: "Índice da especificação do Workinhoo entregue na AV2 de Análise e Projeto de Sistemas de Informação: casos de uso, modelagem UML e arquitetura."
---

# Especificação do Projeto do Sistema (AV2)

Especificação do Workinhoo entregue na AV2 da disciplina **Análise e Projeto de Sistemas de Informação (APSI)**, do Bacharelado em Sistemas de Informação do Instituto Federal de Alagoas (IFAL), ministrada pelo professor Augusto Cesar Melo de Oliveira.

A fonte destas páginas fica na pasta [`docs/`](https://github.com/quokequack/Workinhoo/tree/main/docs) do repositório principal do sistema, junto com o código.

## Equipe

| Integrante | GitHub |
|---|---|
| Andrezza Abreu | [dzzabreu](https://github.com/dzzabreu) |
| Isaque de Souza Braga | [isaquebraga](https://github.com/isaquebraga) |
| Maria Luísa Alaquoke | [quokequack](https://github.com/quokequack) |
| Renilson José da Silva Santos | [renilsou](https://github.com/renilsou) |

## Itens da AV2

| Item | Exigência | Onde está |
|---|---|---|
| 1 | Pelo menos três casos de uso principais detalhados, um por integrante da equipe | Quatro casos de uso do processo de orçamento, o que corresponde a um por integrante: [UC25 Solicitar orçamento](./casos-de-uso/UC25-solicitar-orcamento.md), [UC26 Responder orçamento](./casos-de-uso/UC26-responder-orcamento.md), [UC27 Aceitar orçamento](./casos-de-uso/UC27-aceitar-orcamento.md) e [UC29 Recusar orçamento](./casos-de-uso/UC29-recusar-orcamento.md) |
| 2 | Diagrama de atividade de um processo importante do sistema | [Diagrama de atividades do processo de contratação de serviço](./diagramas/atividade/README.md) |
| 2 | Diagramas de classes VCP dos casos de uso principais | [Diagramas VCP](./diagramas/vcp/README.md) da UC25, da UC26, da UC27 e da UC29 |
| 2 | Diagramas de interação (sequência e comunicação) dos casos de uso principais | [Diagramas de sequência](./diagramas/sequencia/README.md) e [diagramas de comunicação](./diagramas/comunicacao/README.md) dos quatro casos de uso |
| 3 | Diagrama de pacotes | [Diagrama de pacotes](./arquitetura/diagrama-de-pacotes.md) do sistema e do pacote `app` da API |
| 3 | Classes e interfaces | [Classes e interfaces](./arquitetura/classes-e-interfaces.md) da API e do front-end |
| 3 | Padrão MVC e framework usado | [Padrão MVC e frameworks](./arquitetura/mvc-e-framework.md): Laravel 13 na API e Vue.js 3 no front-end |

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
