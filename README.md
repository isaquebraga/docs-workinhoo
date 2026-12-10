# Documentação do Workinhoo

Site de documentação oficial do **Workinhoo**, marketplace de trabalhos informais desenvolvido no Bacharelado em Sistemas de Informação do IFAL. Reúne o guia do usuário, a documentação técnica e a especificação do projeto entregue na AV2 de Análise e Projeto de Sistemas de Informação. O site foi construído com o [Docusaurus](https://docusaurus.io/) e segue a abordagem *Docs as Code*: o conteúdo é escrito em Markdown e MDX, versionado com Git e publicado automaticamente no GitHub Pages pelo GitHub Actions.

**Site publicado:** https://isaquebraga.github.io/docs-workinhoo/

## Conteúdo

- **Especificação do projeto (AV2):** índice da entrega de Análise e Projeto de Sistemas de Informação.
- **Requisitos:** requisitos funcionais e não funcionais, restrições de escopo e regras de negócio.
- **Casos de uso:** UC25, UC26, UC27 e UC29, do processo de orçamento.
- **Diagramas UML:** atividades, classes VCP, sequência e comunicação.
- **Arquitetura:** diagrama de pacotes, classes e interfaces, padrão MVC e frameworks, visão geral, modelo de dados e API REST.
- **Guia do Usuário:** instalação no Windows e no Linux, primeiros passos e solicitação de orçamentos.
- **Novidades:** registro das versões da documentação.

## Requisitos

- Node.js 20 ou superior (recomenda-se a versão LTS)
- npm

## Executar localmente

```bash
npm install
npm run start
```

O site abre em `http://localhost:3000/docs-workinhoo/` e é recarregado automaticamente a cada alteração salva.

## Gerar a versão de produção

```bash
npm run build
npm run serve
```

O comando `build` gera o site estático na pasta `build/` e falha se houver links quebrados; o `serve` exibe o resultado final localmente.

## Estrutura

| Pasta ou arquivo | Conteúdo |
| --- | --- |
| `docs/` | Páginas da documentação: especificação (requisitos, casos de uso e diagramas UML), arquitetura e guia do usuário |
| `blog/` | Posts de novidades, autores e etiquetas |
| `src/pages/` | Página inicial e página Sobre |
| `src/css/custom.css` | Cores do tema |
| `static/img/` | Logo, favicon e imagens |
| `docusaurus.config.js` | Configuração geral do site |
| `.github/workflows/deploy.yml` | Publicação no GitHub Pages |

## Publicação

A cada `git push` na branch `main`, o workflow `.github/workflows/deploy.yml` instala as dependências com `npm ci`, gera o site com `npm run build` e publica a pasta `build/` no GitHub Pages.

## Especificação do projeto

As páginas de requisitos, casos de uso, diagramas UML e arquitetura têm a mesma fonte da pasta [`docs/`](https://github.com/quokequack/Workinhoo/tree/main/docs) do repositório principal. Ao alterar uma delas, atualize também a outra para manter o site e o repositório iguais.

Os diagramas são escritos em [Mermaid](https://mermaid.js.org) dentro dos arquivos Markdown e exibidos pelo tema `@docusaurus/theme-mermaid`; os diagramas de atividades e de pacotes são imagens (SVG e PNG) guardadas ao lado das páginas.

## Créditos

Site criado por Isaque de Souza Braga na disciplina Tópicos Especiais em Sistemas de Informação, ministrada pelo professor Elvys Alves Soares no IFAL Campus Maceió. A especificação do projeto foi elaborada por Andrezza Abreu, Isaque de Souza Braga, Maria Luísa Alaquoke e Renilson José da Silva Santos na disciplina Análise e Projeto de Sistemas de Informação, ministrada pelo professor Augusto Cesar Melo de Oliveira. O Workinhoo é desenvolvido pela equipe do Projeto Integrador, e o código-fonte está disponível em [quokequack/Workinhoo](https://github.com/quokequack/Workinhoo).
