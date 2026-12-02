# Documentação do Workinhoo

Site de documentação técnica do **Workinhoo**, marketplace de trabalhos informais desenvolvido no Projeto Integrador do Bacharelado em Sistemas de Informação do IFAL. O site foi construído com o [Docusaurus](https://docusaurus.io/) e segue a abordagem *Docs as Code*: o conteúdo é escrito em Markdown e MDX, versionado com Git e publicado automaticamente no GitHub Pages pelo GitHub Actions.

**Site publicado:** https://isaquebraga.github.io/docs-workinhoo/

## Conteúdo

- **Guia do Usuário:** instalação no Windows e no Linux, primeiros passos e solicitação de orçamentos.
- **Arquitetura:** visão geral, modelo de dados e API REST.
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
| `docs/` | Páginas da documentação, organizadas nas categorias Guia do Usuário e Arquitetura |
| `blog/` | Posts de novidades, autores e etiquetas |
| `src/pages/` | Página inicial e página Sobre |
| `src/css/custom.css` | Cores do tema |
| `static/img/` | Logo, favicon e imagens |
| `docusaurus.config.js` | Configuração geral do site |
| `.github/workflows/deploy.yml` | Publicação no GitHub Pages |

## Publicação

A cada `git push` na branch `main`, o workflow `.github/workflows/deploy.yml` instala as dependências com `npm ci`, gera o site com `npm run build` e publica a pasta `build/` no GitHub Pages.

## Créditos

Documentação produzida por Isaque de Souza Braga na disciplina Tópicos Especiais em Sistemas de Informação, ministrada pelo professor Elvys Alves Soares no IFAL Campus Maceió. O Workinhoo é desenvolvido pela equipe do Projeto Integrador, e o código-fonte está disponível em [quokequack/Workinhoo](https://github.com/quokequack/Workinhoo).
