import { themes as prismThemes } from 'prism-react-renderer';

const config = {
  title: 'Workinhoo',
  tagline:
    'Guia do usuário, especificação e documentação técnica do marketplace de trabalhos informais',
  favicon: 'img/favicon.ico',

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],

  future: {
    v4: true,
  },

  url: 'https://isaquebraga.github.io',
  baseUrl: '/docs-workinhoo/',

  organizationName: 'isaquebraga',
  projectName: 'docs-workinhoo',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/isaquebraga/docs-workinhoo/tree/main/',
        },
        blog: {
          blogTitle: 'Novidades',
          blogDescription: 'Novidades e versões da documentação do Workinhoo',
          blogSidebarTitle: 'Posts recentes',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/isaquebraga/docs-workinhoo/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/workinhoo-social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Workinhoo',
      logo: {
        alt: 'Logo do Workinhoo',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/docs/intro',
          position: 'left',
          label: 'Documentação',
          activeBaseRegex: '/docs/(?!especificacao-do-projeto)',
        },
        {
          to: '/docs/especificacao-do-projeto',
          position: 'left',
          label: 'Especificação',
          activeBaseRegex: '/docs/especificacao-do-projeto',
        },
        { to: '/blog', label: 'Novidades', position: 'left' },
        { to: '/sobre', label: 'Sobre', position: 'left' },
        {
          href: 'https://github.com/isaquebraga/docs-workinhoo',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentação',
          items: [
            {
              label: 'Visão geral',
              to: '/docs/intro',
            },
            {
              label: 'Especificação do sistema',
              to: '/docs/especificacao-do-projeto',
            },
            {
              label: 'Diagramas UML',
              to: '/docs/diagramas',
            },
            {
              label: 'Arquitetura',
              to: '/docs/arquitetura',
            },
            {
              label: 'Guia do Usuário',
              to: '/docs/category/guia-do-usuario',
            },
          ],
        },
        {
          title: 'Workinhoo',
          items: [
            {
              label: 'Repositório do sistema',
              href: 'https://github.com/quokequack/Workinhoo',
            },
            {
              label: 'Wiki do projeto',
              href: 'https://github.com/quokequack/Workinhoo/wiki',
            },
          ],
        },
        {
          title: 'Mais',
          items: [
            {
              label: 'Novidades',
              to: '/blog',
            },
            {
              label: 'Sobre',
              to: '/sobre',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/isaquebraga/docs-workinhoo',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Equipe Workinhoo. Feito com Docusaurus.`,
    },
    mermaid: {
      theme: { light: 'default', dark: 'dark' },
      options: {
        sequence: { useMaxWidth: false },
        class: { useMaxWidth: false },
        flowchart: { useMaxWidth: false },
        er: { useMaxWidth: false },
      },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'bash',
        'powershell',
        'ini',
        'markup-templating',
        'php',
      ],
    },
  },
};

export default config;
