---
title: Sobre
description: Sobre a documentação do Workinhoo, marketplace de trabalhos informais, e sobre a equipe que mantém o sistema.
---

# Sobre o projeto

Este site é a documentação oficial do **Workinhoo**, marketplace de trabalhos informais que aproxima quem precisa de um serviço dos profissionais autônomos da própria região. Aqui ficam o guia do usuário, a especificação do sistema e a documentação técnica da arquitetura.

## Equipe

O Workinhoo é desenvolvido pela seguinte equipe:

| Integrante            | Papel no projeto                             |
| --------------------- | -------------------------------------------- |
| Maria Luísa Alaquoke  | Gerente de projeto e desenvolvedora back-end |
| Igor Rocha Pereira    | Líder técnico e desenvolvedor back-end       |
| Isaque de Souza Braga | Desenvolvedor front-end e tester             |
| Renilson José         | Designer e desenvolvedor front-end           |
| Andrezza Abreu        | Desenvolvedora front-end e designer          |
| Eduardo Calado        | Tester e desenvolvedor back-end              |

O site de documentação foi criado por Isaque de Souza Braga. A [especificação do sistema](/docs/especificacao-do-projeto) (requisitos, casos de uso, diagramas UML e arquitetura) foi elaborada por Andrezza Abreu, Isaque de Souza Braga, Maria Luísa Alaquoke e Renilson José da Silva Santos.

## Como a documentação é feita

O site segue a abordagem Docs as Code: as páginas são escritas em Markdown e MDX, versionadas com Git no GitHub e publicadas automaticamente no GitHub Pages por um workflow do GitHub Actions a cada envio para a branch `main`. O gerador de sites estáticos utilizado é o Docusaurus 3, e os diagramas UML são escritos em Mermaid, convertidos em imagem pelo próprio site.

A fonte da especificação fica na pasta [`docs/`](https://github.com/quokequack/Workinhoo/tree/main/docs) do repositório principal do sistema, e as páginas deste site são mantidas com o mesmo conteúdo.

## Mais informações

O código-fonte está no repositório [quokequack/Workinhoo](https://github.com/quokequack/Workinhoo), e outras informações sobre o sistema estão na [wiki do projeto](https://github.com/quokequack/Workinhoo/wiki).
