---
sidebar_position: 1
sidebar_label: Visão geral
title: Workinhoo
description: Visão geral do Workinhoo, marketplace de trabalhos informais desenvolvido no Bacharelado em Sistemas de Informação do IFAL.
---

# Workinhoo

O **Workinhoo** é um marketplace de trabalhos informais que aproxima quem precisa de um serviço dos profissionais autônomos da própria região, como pintores, costureiras, encanadores, eletricistas e diaristas. O sistema funciona como vitrine e ponte de contato: o contratador encontra o prestador, solicita um orçamento pela plataforma e conclui a negociação diretamente pelo WhatsApp.

![Página inicial do Workinhoo, com o botão Criar conta e o menu Sobre, Como funciona e Serviços](/img/workinhoo-pagina-inicial.png)

## O problema

Os trabalhadores informais dependem quase exclusivamente da indicação "boca a boca" para divulgar os seus serviços. Quem precisa contratar, por sua vez, nem sempre sabe a quem recorrer. O Workinhoo reúne essas duas pontas em um único lugar, com foco na comunidade local de Alagoas.

## Para quem é esta documentação

- **Avaliação da disciplina APSI:** a [Especificação do projeto (AV2)](./especificacao-do-projeto.md) reúne os casos de uso principais, os diagramas UML e a arquitetura do sistema.
- **Usuários:** o [Guia do Usuário](./guia-do-usuario/primeiros-passos.md) explica como criar uma conta, encontrar prestadores e [solicitar orçamentos](./guia-do-usuario/orcamentos.md).
- **Desenvolvedores:** a [Arquitetura](./arquitetura/README.md) apresenta os componentes, os pacotes, as classes e o padrão MVC do sistema, e o guia de [Instalação](./guia-do-usuario/instalacao.mdx) mostra como executá-lo localmente.

## Perfis de usuário

| Perfil | O que faz no sistema |
| --- | --- |
| Contratador | Busca prestadores que atendem o seu bairro, consulta perfis e portfólios e solicita orçamentos. |
| Prestador | Divulga especialidades, bairros atendidos e portfólio, e responde às solicitações de orçamento. |

## Escopo

O Workinhoo não realiza intermediação financeira. A plataforma registra o contato entre contratador e prestador, mas o pagamento, o contrato e o acompanhamento do serviço ficam a cargo das partes.

:::info[Projeto acadêmico]
O Workinhoo é desenvolvido no componente curricular Projeto Integrador do Bacharelado em Sistemas de Informação do Instituto Federal de Alagoas (IFAL). A especificação do sistema (requisitos, casos de uso, diagramas UML e arquitetura) foi elaborada na disciplina Análise e Projeto de Sistemas de Informação. O código-fonte está disponível no repositório [quokequack/Workinhoo](https://github.com/quokequack/Workinhoo).
:::
