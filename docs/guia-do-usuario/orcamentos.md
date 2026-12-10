---
sidebar_position: 3
title: Solicitar orçamentos
description: Como encontrar prestadores, solicitar um orçamento e concluir a negociação pelo WhatsApp no Workinhoo.
---

# Solicitar orçamentos

Depois de entrar no sistema, o contratador encontra prestadores, consulta os perfis e solicita orçamentos. Esta página descreve esse fluxo do ponto de vista de quem contrata e de quem presta o serviço.

## Encontrar prestadores

A página inicial do usuário conectado reúne a busca de serviços, as **Categorias de Serviços** e os prestadores **em destaque**, selecionados com base em avaliações e serviços concluídos.

De acordo com o modelo de localização do projeto, a busca considera os bairros atendidos por cada prestador:

- com a localização do aparelho ativada, o sistema identifica o bairro em que o usuário está e apresenta os prestadores que atendem esse bairro;
- sem a localização, a busca é feita pelo bairro informado pelo usuário.

Entre os prestadores que atendem o mesmo bairro, aparecem primeiro aqueles cuja localização de referência está mais próxima do usuário.

## Consultar o perfil do prestador

O perfil do prestador é organizado em três abas:

| Aba | Conteúdo |
| --- | --- |
| Sobre | Descrição profissional, especialidades e área de atendimento. |
| Portfólio | Fotos e descrições de trabalhos realizados. |
| Avaliações | Notas e comentários deixados por contratadores. |

## Solicitar um orçamento

1. No perfil do prestador, abra a opção de solicitar orçamento.
2. Escolha o **Serviço desejado** entre as especialidades do prestador.
3. Informe o **Local do atendimento**, com o bairro e a cidade.
4. Descreva o problema ou a necessidade, em até 255 caracteres.
5. Escolha a **Faixa de horário desejada** (manhã, tarde ou noite) e, se quiser, adicione fotos que ajudem o prestador a entender o serviço.
6. Envie a solicitação.

O prestador recebe um e-mail que o avisa da nova solicitação.

## Responder e aceitar o orçamento

1. O prestador responde à solicitação com o **valor** do serviço e, se quiser, com uma **observação**.
2. O contratador recebe a resposta por e-mail e decide se **aceita** ou **recusa** o orçamento.
3. Quando o orçamento é aceito, o sistema registra um **acordo** entre as partes.
4. A negociação continua pelo **WhatsApp**: o sistema abre uma conversa com o telefone cadastrado pelo prestador.

:::info[Sem intermediação financeira]
O Workinhoo não processa pagamentos nem controla contratos. Os valores e as condições combinados pelo WhatsApp ficam sob a responsabilidade do contratador e do prestador.
:::

:::warning[Telefone do prestador]
O contato pelo WhatsApp utiliza o telefone informado no cadastro do prestador. Um número desatualizado impede que o contratador inicie a conversa.
:::

:::note[Funcionalidade em desenvolvimento]
A API já registra as solicitações, as respostas, o aceite e a recusa de orçamentos, mas as telas desse fluxo ainda estão sendo integradas a ela. A situação de cada etapa está descrita na página [Diagramas UML](../diagramas/README.md#situação-da-implementação).
:::

## Depois do serviço

O escopo do projeto prevê que, quando o prestador marcar o serviço como finalizado, o sistema gere um **recibo** para o contratador e que as duas partes se avaliem mutuamente. As avaliações alimentam a seleção dos prestadores em destaque.
