---
title: Especificação atualizada com o sistema integrado
authors: [isaque]
tags: [especificacao]
---

Com a integração completa das telas à API, a especificação foi revisada para corresponder ao código atual do Workinhoo.

{/* truncate */}

As principais mudanças desta revisão são:

- **Documento de requisitos:** a situação de cada requisito foi conferida no código. Busca, Top 10, edição do perfil, tornar-se prestador, finalização do serviço, recibo, avaliações e notificações passaram a constar como implementados, e foram incluídos os requisitos RF33 (cancelar solicitação), RF34 (notificações) e RF35 (gerenciar a conta) e as regras RN18 a RN21.
- **Casos de uso:** os fluxos da UC25, UC26, UC27 e UC29 incluem as notificações no sistema, os anexos da solicitação e os novos fluxos de exceção.
- **Diagramas UML:** as VCPs e os diagramas de sequência e de comunicação foram refeitos com as classes atuais do processo de orçamento, como o `IntegracaoOrcamentoController`, a `PrestadorOrcamentoPolicy`, o `SolicitacaoObserver` e a tela `SolicitacaoView`.
- **Arquitetura:** os diagramas de pacotes foram gerados de novo a partir do código, e as páginas de classes e interfaces, padrão MVC, API REST e modelo de dados descrevem os módulos de avaliações, notificações, recibos e conta.
- **Guia do usuário:** o guia de orçamentos cobre todo o processo, da busca à avaliação.
