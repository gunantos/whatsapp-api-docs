module.exports = {
  title: 'WhatsApp API Documentation',
  tagline: 'Dokumentasi resmi WhatsApp API Multi-User',
  url: 'https://docs.whatsapp-api.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',

  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl:
            'https://github.com/gunantos/whatsapp-api-docs/edit/main/{path}',
          versions: {
            current: {
              label: 'v1.0.0',
              path: 'v1.0.0',
            },
          },
        },
        blog: {
          showReadingTime: true,
          editUrl:
            'https://github.com/gunantos/whatsapp-api-docs/blog/main/{path}',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'WhatsApp API',
        logo: {
          alt: 'WhatsApp API Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'introduction',
            position: 'left',
            label: 'Tutorial',
          },
          { to: '/blog', label: 'Blog', position: 'left' },
          {
            href: 'https://github.com/gunantos/whatsapp-api-docs',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Tutorial',
                to: '/docs/introduction',
              },
              {
                label: 'API Reference',
                to: '/docs/api/authentication',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/whatsapp-api',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/whatsapp-api',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/whatsapp_api',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/gunantos/whatsapp-api-docs',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} WhatsApp API Documentation. Built with Docusaurus.`,
      },
      prism: {
        additionalLanguages: ['bash', 'javascript', 'python', 'php', 'json'],
      },
    }),
};