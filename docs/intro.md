---
sidebar_position: 1
sidebar_label: Visão geral
title: Workinhoo
description: Visão geral do Workinhoo, marketplace que aproxima contratadores e prestadores de serviços informais da mesma região.
---

# Workinhoo

O **Workinhoo** é um marketplace de trabalhos informais que aproxima quem precisa de um serviço dos profissionais autônomos da própria região, como pintores, costureiras, encanadores, eletricistas e diaristas. O sistema funciona como vitrine e ponte de contato: o contratador encontra o prestador, solicita um orçamento pela plataforma e conclui a negociação diretamente pelo WhatsApp.

![Página inicial do Workinhoo, com o botão Criar conta e o menu Sobre, Como funciona e Serviços](/img/workinhoo-pagina-inicial.png)

## O problema

Os trabalhadores informais dependem quase exclusivamente da indicação "boca a boca" para divulgar os seus serviços. Quem precisa contratar, por sua vez, nem sempre sabe a quem recorrer. O Workinhoo reúne essas duas pontas em um único lugar, com foco na comunidade local de Alagoas.

## Para quem é esta documentação

- **Usuários:** o [Guia do Usuário](./guia-do-usuario/primeiros-passos.md) explica como criar uma conta, encontrar prestadores e [solicitar orçamentos](./guia-do-usuario/orcamentos.md).
- **Desenvolvedores:** a [Arquitetura](./arquitetura/README.md) apresenta os componentes, os pacotes, as classes e o padrão MVC do sistema, e o guia de [Instalação](./guia-do-usuario/instalacao.mdx) mostra como executá-lo localmente.
- **Analistas e equipe do projeto:** a [Especificação do sistema](./especificacao-do-projeto.md) reúne os requisitos, os casos de uso principais, os diagramas UML e a arquitetura.

## Perfis de usuário

| Perfil | O que faz no sistema |
| --- | --- |
| Contratador | Busca prestadores que atendem o seu bairro, consulta perfis e portfólios, solicita orçamentos, aceita ou recusa as propostas e avalia o serviço. |
| Prestador | Divulga especialidades, serviços com preços, bairros atendidos e portfólio, responde às solicitações de orçamento, conclui os serviços e avalia os contratadores. |

## Escopo

O Workinhoo não realiza intermediação financeira. A plataforma registra a solicitação, o orçamento, o acordo entre contratador e prestador, a conclusão do serviço com o recibo e as avaliações, mas o pagamento e o contrato ficam a cargo das partes.

:::info[Código-fonte]
O código-fonte está disponível no repositório [quokequack/Workinhoo](https://github.com/quokequack/Workinhoo).
:::
