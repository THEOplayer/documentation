import 'dotenv/config';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import { GlobExcludeDefault, parseMarkdownContentTitle } from '@docusaurus/utils';
import type * as Preset from '@docusaurus/preset-classic';
import type { ThemeConfig as DocSearchThemeConfig } from '@docsearch/docusaurus-adapter';
import type * as DocsPlugin from '@docusaurus/plugin-content-docs';
import type * as ClientRedirectsPlugin from '@docusaurus/plugin-client-redirects';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs/src/types';
import type { ThemeConfig as OpenApiThemeConfig } from 'docusaurus-theme-openapi-docs/src/types';
import type { Props as PlatformSidebarNavbarItemProps } from './src/theme/NavbarItem/PlatformSidebarNavbarItem';
import type { Configuration as WebpackConfiguration } from 'webpack';
import sidebarItemsGenerator from './src/plugin/sidebarItemsGenerator';
import remarkLinkRewrite from './src/plugin/remarkLinkRewrite';
import openApiLinkRewrite from './src/plugin/openApiLinkRewrite';
import llmsTxt, { type Options as LlmsTxtOptions } from './src/plugin/llmsTxt';
import path from 'path';
import fs from 'fs';
import redirectsMillicast from './redirectsMillicast.json';
import redirectsAds from './redirectsAds.json';
import redirectsTHEOPlayer from './redirectsTHEOPlayer.json';

// THEOplayer license URL: /docs/theoplayer-license.txt
const theoplayerLicense = process.env.THEOPLAYER_LICENSE || '';
fs.writeFileSync(path.join(__dirname, 'static/theoplayer-license.txt'), theoplayerLicense);

const PR_NUMBER = Number(process.env.DOCUSAURUS_PR_NUMBER ?? -1);
const isProductionDeployment = process.env.NODE_ENV === 'production' && PR_NUMBER <= 0;
const NO_INDEX = ['1', 'true'].includes((process.env.DOCUSAURUS_NO_INDEX ?? '').trim().toLowerCase());

const docsConfigBase = {
  include: [
    '**/*.{md,mdx}',
    // For external projects: include changelogs and /docs folder
    '!(external/**)',
    'external/*/CHANGELOG.md',
    'external/*/*/CHANGELOG.md',
    'external/web-connectors/*/README.md',
    'external/android-connector/connectors/**/README.md',
    'external/android-connector/connectors/uplynk/docs/*.md',
    'external/iOS-Connector/Code/**/README.md',
    'external/iOS-Connector/Code/Uplynk/docs/*.md',
    'external/react-native-connectors/*/README.md',
    'external/react-native-connectors/*/CHANGELOG.md',
    'external/flutter-theoplayer-sdk/flutter_theoplayer_sdk/{CHANGELOG,README}.md',
    'external/flutter-theoplayer-sdk/flutter_theoplayer_sdk/flutter_theoplayer_sdk/{CHANGELOG,README}.md',
    'external/*/{doc,docs}/**/*.{md,mdx}',
  ],
  exclude: [
    ...GlobExcludeDefault,
    // Remove index pages from external projects, we'll generate our own instead
    'external/*/{doc,docs}/**/index.{md,mdx}',
    // Ignore node_modules
    'external/**/node_modules/**/*',
    // Ignore platform-specific docs from Flutter SDK
    'external/flutter-theoplayer-sdk/flutter_theoplayer_sdk_*/**/*',
    'external/flutter-theoplayer-sdk/flutter_theoplayer_sdk/flutter_theoplayer_sdk_*/**/*',
    // Ignore internal docs from Flutter SDK
    'external/flutter-theoplayer-sdk/doc/architecture.md',
  ],
  editUrl: ({ versionDocsDirPath, docPath }) => {
    if (docPath.startsWith('external')) {
      // Edit docs in external project
      return externalDocUrl(docPath);
    }
    // Edit docs in this project
    return `https://github.com/THEOplayer/documentation/blob/-/${versionDocsDirPath}/${docPath}`;
  },
  beforeDefaultRemarkPlugins: [
    [
      remarkLinkRewrite,
      {
        replacer: (url: string, docPath: string) => {
          // External documentation may contain relative URLs to non-Markdown files.
          // Turn them into absolute URLs to GitHub instead.
          if (isRelativeUrl(url) && !isMarkdownUrl(url)) {
            const relativePath = path.relative(__dirname, docPath).replaceAll(path.sep, '/');
            if (relativePath.includes('/external/')) {
              return new URL(url, externalDocUrl(relativePath)).href;
            }
          }
          return url;
        },
      },
    ],
  ],
} satisfies DocsPlugin.Options;

// Remove the index.md[x] from categories
function removeDocIndexItems(items: any) {
  const result = items
    .filter((item: any) => item.type !== 'doc' || !item.id.endsWith('/index'))
    .map((item: any) => {
      if (item.type === 'category') {
        return { ...item, items: removeDocIndexItems(item.items) };
      }
      return item;
    });

  return result;
}

const config: Config = {
  title: 'Dolby OptiView Documentation',
  tagline: 'Discover the latest developer documentation and samples for OptiView products',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: process.env.DOCUSAURUS_URL || 'https://optiview.dolby.com/',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: process.env.DOCUSAURUS_BASE_URL || '/docs/',
  trailingSlash: true,
  noIndex: NO_INDEX,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Dolby', // Usually your GitHub org/user name.
  projectName: 'documentation', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  future: {
    v4: true,
    faster: true,
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        googleTagManager: {
          containerId: 'GTM-TVR6CV9',
        },
        gtag: {
          trackingID: 'G-VCRXHMHS4M',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'theoplayer',
        path: 'theoplayer',
        routeBasePath: '/theoplayer',
        sidebarPath: './sidebarsTheoplayer.ts',
        lastVersion: 'current',
        onlyIncludeVersions: isProductionDeployment
          ? undefined
          : // v6 and v7 aren't being updated anymore.
            // We still have links to v4 and v8 docs, so we always need to build those.
            ['current', 'v10', 'v9', 'v8', 'v4'],
        versions: {
          current: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer/version.txt'), 'utf8').trim(),
          },
          v10: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v10/version.txt'), 'utf8').trim(),
            banner: 'none',
            noIndex: true,
          },
          v9: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v9/version.txt'), 'utf8').trim(),
            banner: 'unmaintained',
            noIndex: true,
          },
          v8: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v8/version.txt'), 'utf8').trim(),
            banner: 'unmaintained',
            noIndex: true,
          },
          v7: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v7/version.txt'), 'utf8').trim(),
            banner: 'unmaintained',
            noIndex: true,
          },
          v6: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v6/version.txt'), 'utf8').trim(),
            banner: 'unmaintained',
            noIndex: true,
          },
          v4: {
            label: fs.readFileSync(path.join(__dirname, 'theoplayer_versioned_docs/version-v4/version.txt'), 'utf8').trim(),
            banner: 'unmaintained',
            noIndex: true,
          },
        },
        async sidebarItemsGenerator(args) {
          const sidebarItems = await sidebarItemsGenerator(args);
          return removeDocIndexItems(sidebarItems);
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'ads',
        path: 'ads',
        routeBasePath: '/ads',
        sidebarPath: './sidebarsAds.ts',
        docItemComponent: '@theme/ApiItem',
        lastVersion: 'current',
        versions: {
          current: {
            label: 'v2',
          },
          v1: {
            label: 'v1',
            banner: 'none',
          },
        },
        async sidebarItemsGenerator(args) {
          const sidebarItems = await sidebarItemsGenerator(args);
          return removeDocIndexItems(sidebarItems);
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'adengine',
        path: 'adengine',
        routeBasePath: '/ad-engine',
        sidebarPath: './sidebarsAdEngine.ts',
        docItemComponent: '@theme/ApiItem',
        async sidebarItemsGenerator(args) {
          const sidebarItems = await sidebarItemsGenerator(args);
          return removeDocIndexItems(sidebarItems);
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'ad-engine-api',
        docsPluginId: 'adengine',
        config: {
          reference: {
            specPath: 'adengine/static/ad-engine.yaml',
            outputDir: 'adengine/reference',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      } satisfies OpenApiPlugin.PluginOptions,
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'theolive',
        path: 'theolive',
        routeBasePath: '/theolive',
        sidebarPath: './sidebarsTheolive.ts',
        docItemComponent: '@theme/ApiItem',
        lastVersion: 'current',
        versions: {
          current: {
            label: 'v2',
          },
          v1: {
            label: 'v1',
            banner: 'none',
          },
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'millicast',
        path: 'millicast',
        routeBasePath: '/millicast',
        sidebarPath: './sidebarsMillicast.ts',
        docItemComponent: '@theme/ApiItem',
        async sidebarItemsGenerator(args) {
          const sidebarItems = await sidebarItemsGenerator(args);
          return removeDocIndexItems(sidebarItems);
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      'docusaurus-plugin-image-zoom',
      {
        id: 'docusaurus-plugin-image-zoom',
        path: 'millicast',
        routeBasePath: '/millicast',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        ...docsConfigBase,
        id: 'contributing',
        path: 'contributing',
        routeBasePath: '/contributing',
        sidebarPath: './sidebarsContributing.ts',
        versions: {
          current: {
            noIndex: true,
          },
        },
      } satisfies DocsPlugin.Options,
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'ads-api',
        docsPluginId: 'ads',
        config: {
          ads: {
            version: 'v2',
            label: 'v2',
            specPath: '.docusaurus/openapi/ads-v2/openapi.json',
            outputDir: 'ads/api/reference',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
          signaling: {
            version: 'v1',
            label: 'v1',
            specPath: 'ads_versioned_docs/version-v1/api/ads-client.swagger.json',
            outputDir: 'ads_versioned_docs/version-v1/api/signaling',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      } satisfies OpenApiPlugin.PluginOptions,
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'millicast-api',
        docsPluginId: 'millicast',
        config: {
          millicast: {
            specPath: 'https://api.millicast.com/openapi/v1/openapi.json',
            outputDir: 'millicast/api',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
            markdownGenerators: openApiLinkRewrite(),
          },
          millicastDirector: {
            specPath: 'https://director.millicast.com/openapi/v1/openapi.json',
            outputDir: 'millicast/api/director',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
          millicastReportingApi: {
            specPath: 'https://analyticsapi.millicast.com/openapi/v1/openapi.json',
            outputDir: 'millicast/api/reporting',
            hideSendButton: true,
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      } satisfies OpenApiPlugin.PluginOptions,
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'theolive-api',
        docsPluginId: 'theolive',
        config: {
          theolive: {
            version: 'v2',
            label: 'v2',
            specPath: 'https://api.theo.live/v2/api-docs/swagger.json',
            outputDir: `theolive/api/`,
            hideSendButton: false,
            sidebarOptions: {
              groupPathsBy: 'tag',
              sidebarCollapsible: true,
            },
            markdownGenerators: openApiLinkRewrite(),
          },
          channels: theoLiveV1OpenApiOptions('channels'),
          events: theoLiveV1OpenApiOptions('events'),
          reports: theoLiveV1OpenApiOptions('reports'),
          schedulers: theoLiveV1OpenApiOptions('schedulers'),
          webhooks: theoLiveV1OpenApiOptions('webhooks'),
        },
      } satisfies OpenApiPlugin.PluginOptions,
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [...redirectsMillicast, ...redirectsAds, ...redirectsTHEOPlayer],
        createRedirects(existingPath) {
          const uiPathMatch = existingPath.match(/^\/theoplayer\/ui\/(web|android|ios|react-native|roku)(\/.*)?$/);
          if (uiPathMatch) {
            const [, platform, suffix = ''] = uiPathMatch;
            const oldPrefix = `/theoplayer/how-to-guides/${platform}/ui`;
            const oldPaths = [`${oldPrefix}${suffix}`];
            if (suffix === '' || suffix === '/' || ['/open-video-ui/', '/open-video-ui/react/', '/chromeless/', '/default-ui/'].includes(suffix)) {
              oldPaths.push(`${oldPrefix}${suffix}${suffix.endsWith('/') ? '' : '/'}introduction/`);
            }
            if (platform === 'web' && suffix.startsWith('/open-video-ui/react/') && suffix !== '/open-video-ui/react/') {
              oldPaths.push(suffix);
            } else if (
              platform === 'web' &&
              suffix.startsWith('/open-video-ui/') &&
              !suffix.startsWith('/open-video-ui/react/') &&
              suffix !== '/open-video-ui/' &&
              suffix !== '/open-video-ui/getting-started/'
            ) {
              oldPaths.push(suffix.replace('/open-video-ui/', '/open-video-ui/web/'));
            } else if (platform === 'android' && suffix.startsWith('/open-video-ui/') && suffix !== '/open-video-ui/') {
              oldPaths.push(suffix.replace('/open-video-ui/', '/open-video-ui/android/'));
            } else if (platform === 'react-native' && suffix.startsWith('/open-video-ui/') && suffix !== '/open-video-ui/') {
              oldPaths.push(suffix.replace('/open-video-ui/', '/open-video-ui/react-native/'));
            }
            return oldPaths;
          } else if (existingPath.startsWith('/theoplayer/how-to-guides/web/uplynk/')) {
            return [existingPath.replace('/theoplayer/how-to-guides/web/uplynk/', '/theoplayer/how-to-guides/miscellaneous/verizon-media/')];
          } else if (existingPath.startsWith('/theolive/v1/api/')) {
            return [existingPath.replace('/theolive/v1/api/', '/theolive/api/')];
          } else if (existingPath.startsWith('/ads/v1/')) {
            return [existingPath.replace('/ads/v1/', '/ads/')];
          } else if (existingPath === '/theolive/channel/metadata-insertion') {
            return ['/theolive/contribution/sei-messages'];
          }
          return undefined;
        },
      } satisfies ClientRedirectsPlugin.Options,
    ],
    [
      llmsTxt,
      {
        // Generates /llms.txt, /llms-full.txt, /<product>/llms.txt, /<product>/llms-full.txt and a .md twin of every page
        llmsTxt: {
          siteTitle: 'Dolby OptiView Documentation',
          siteDescription: 'Developer documentation for Dolby OptiView Player, Live, Real-time, Ads and Ad Engine.',
          content: {
            enableMarkdownFiles: true,
            relativePaths: false,
            includeBlog: false,
            includePages: false,
            includeGeneratedIndex: false,
            excludeRoutes: [
              // Unmaintained Player versions
              '**/theoplayer/v{4,5,6,7,8,9}/**',
              '**/contributing/**',
              '**/search/**',
              '**/404*',
            ],
            // OpenAPI pages render with `@theme/ApiItem`, which uses `.theme-api-markdown`
            contentSelectors: ['.theme-doc-markdown', '.theme-api-markdown', 'main'],
          },
          onRouteError: 'warn',
        },
        products: [
          {
            slug: 'theoplayer',
            title: 'Dolby OptiView Player',
            description:
              "Dolby OptiView Player (formerly THEOplayer) enables you to deploy cutting-edge video playback experiences on any device. Use the basic default UI, customize your player with Open Video UI's ready-made components, or build a complete UI from scratch with the chromeless player.",
            platformSidebars: {
              web: 'Web SDK',
              android: 'Android SDK',
              ios: 'iOS & tvOS SDK',
              'react-native': 'React Native SDK',
              flutter: 'Flutter SDK',
              chromecast: 'Chromecast SDK',
              roku: 'Roku SDK',
            },
          },
          {
            slug: 'theolive',
            title: 'Dolby OptiView Live',
            description:
              "Dolby OptiView's Live-streaming solution enables you to stream with consistency to any audience size with the best quality of experience, whether it's for a large live broadcast event, sports betting, or interactive entertainment.",
          },
          {
            slug: 'millicast',
            title: 'Dolby OptiView Real-time Streaming',
            description:
              "Dolby OptiView's Real-time Streaming (formerly Millicast) makes it easier to globally stream your high-value content with broadcast-quality picture and sound to massive audiences all with subsecond latency.",
          },
          {
            slug: 'ads',
            title: 'Dolby OptiView Ads',
            description:
              'Dolby OptiView Ads enables you to deliver a seamless, less intrusive ad experience, designed to boost viewer engagement and maximize ad revenue.',
          },
          {
            slug: 'ad-engine',
            title: 'Dolby OptiView Ad Engine',
            description:
              'The Dolby OptiView Ad Engine is a just-in-time, serverless conformance service that transforms ads from their original master format into a streaming format that matches the primary content stream.',
          },
        ],
      } satisfies LlmsTxtOptions,
    ],
    [
      (_context: unknown, pluginOptions: unknown) => {
        const options = pluginOptions as { webpack: (isServer: boolean) => WebpackConfiguration };
        return {
          name: 'webpack-plugin',
          configureWebpack(_config: WebpackConfiguration, isServer: boolean) {
            return options.webpack(isServer);
          },
        };
      },
      {
        webpack: (isServer: boolean): WebpackConfiguration => ({
          optimization: {
            // https://github.com/facebook/docusaurus/discussions/11199
            concatenateModules: isProductionDeployment ? !isServer : false,
          },
        }),
      },
    ],
    '@docsearch/docusaurus-adapter',
  ],

  themes: ['docusaurus-theme-openapi-docs'],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      const { frontMatter } = result;
      const parsedDocPath = parseDocPath(params.filePath)!;
      const { docPluginId } = parsedDocPath;
      let { docPath } = parsedDocPath;
      if (docPath.startsWith('external/web-ui/') && typeof frontMatter.slug === 'string') {
        frontMatter.slug = frontMatter.slug
          .replace(/^\/web(?=\/|$)/, '/ui/web/open-video-ui')
          .replace(/^\/react(?=\/|$)/, '/ui/web/open-video-ui/react');
      }
      if (!frontMatter.slug && docPath.startsWith('external/')) {
        // Add a slug to all external doc pages
        frontMatter.slug = docPath
          // Remove extension
          .replace('external/', '')
          .replace(/\.mdx?$/, '')
          // Map external projects to desired URLs
          .replace('web-ui/docs/react/', '/ui/web/open-video-ui/react/')
          .replace('web-ui/docs/', '/ui/web/open-video-ui/')
          .replace('android-ui/docs/', '/ui/android/open-video-ui/')
          .replace('web-ui/react/CHANGELOG', '/ui/web/open-video-ui/react/changelog')
          .replace('web-ui/CHANGELOG', '/ui/web/open-video-ui/changelog')
          .replace('android-ui/CHANGELOG', '/ui/android/open-video-ui/changelog')
          .replace('react-native-theoplayer/CHANGELOG', '/changelog/react-native')
          .replace('react-native-theoplayer/doc/', '/getting-started/frameworks/react-native/')
          .replace('flutter-theoplayer-sdk/flutter_theoplayer_sdk/flutter_theoplayer_sdk/', 'flutter-theoplayer-sdk/flutter_theoplayer_sdk/')
          .replace('flutter-theoplayer-sdk/flutter_theoplayer_sdk/CHANGELOG', '/flutter/changelog')
          .replace('flutter-theoplayer-sdk/flutter_theoplayer_sdk/README', '/getting-started/frameworks/flutter/getting-started')
          .replace('flutter-theoplayer-sdk/doc/', '/flutter/guides/')
          .replace('react-native-theoplayer-ui/CHANGELOG', '/ui/react-native/open-video-ui/changelog')
          .replace('react-native-theoplayer-ui/doc/', '/ui/react-native/open-video-ui/')
          .replace(/react-native-connectors\/([^/]+)\/CHANGELOG/, '/connectors/react-native/$1/changelog')
          .replace(/react-native-connectors\/([^/]+)\/README/, '/connectors/react-native/$1/getting-started')
          .replace(/react-native-connectors\/([^/]+)\/doc\//, '/connectors/react-native/$1/')
          .replace(/web-connectors\/([^/]+)\/CHANGELOG/, '/connectors/web/$1/changelog')
          .replace(/web-connectors\/([^/]+)\/README/, '/connectors/web/$1/getting-started')
          .replace(/web-connectors\/([^/]+)\/doc\//, '/connectors/web/$1/')
          .replace(/android-connector\/connectors(?:\/[^/]+)*\/([^/]+)\/CHANGELOG/, '/connectors/android/$1/changelog')
          .replace(/android-connector\/connectors(?:\/[^/]+)*\/([^/]+)\/README/, '/connectors/android/$1/getting-started')
          .replace(/android-connector\/connectors(?:\/[^/]+)*\/([^/]+)\/docs?\//, '/connectors/android/$1/')
          .replace(/iOS-Connector\/CHANGELOG/, '/connectors/ios/changelog')
          .replace(/iOS-Connector\/Code\/([^/]+)-Examples\/README/, '/connectors/ios/$1/examples')
          .replace(/iOS-Connector\/Code\/([^/]+)\/README/, '/connectors/ios/$1/getting-started')
          .replace(/iOS-Connector\/Code\/([^/]+)\/docs?\//, '/connectors/ios/$1/')
          .toLowerCase();
      }
      docPath = docPath.toLowerCase();
      if (docPath.endsWith('changelog.md') || docPath.includes('/changelog/')) {
        // Fix changelog titles
        frontMatter.title ??= 'Changelog';
        if (!frontMatter.description) {
          if (docPath.includes('web-ui/') || docPath.includes('android-ui/') || docPath.includes('react-native-theoplayer-ui/')) {
            frontMatter.description = "Find out what's new in Open Video UI.";
          } else if (docPluginId === 'theoplayer' && !docPath.includes('connector')) {
            frontMatter.description = "Find out what's new in the OptiView Player.";
          } else {
            frontMatter.description = "Find out what's new.";
          }
        }
        frontMatter.sidebar_custom_props ??= { icon: '📰' };
        // Don't show nested headings in table of contents for changelog
        frontMatter.toc_min_heading_level = 2;
        frontMatter.toc_max_heading_level = 2;
      } else if (docPath.endsWith('examples/readme.md')) {
        frontMatter.title ??= 'Examples';
        frontMatter.sidebar_custom_props ??= { icon: '🛝' };
      } else if (docPath.endsWith('readme.md')) {
        frontMatter.title ??= 'Getting started';
        if (!frontMatter.description) {
          if (docPath.includes('web-ui/') || docPath.includes('android-ui/') || docPath.includes('react-native-theoplayer-ui/')) {
            frontMatter.description = 'Start building your UI in just a few minutes!';
          } else if (docPath.includes('connector')) {
            frontMatter.description = 'Set up your connector in just a few minutes!';
          } else {
            frontMatter.description = 'Set up your first OptiView Player in just a few minutes!';
          }
        }
        frontMatter.sidebar_custom_props ??= { icon: '🚀 ' };
      }
      if (!frontMatter.title && !path.basename(params.filePath).startsWith('_') && !parseMarkdownContentTitle(result.content).contentTitle) {
        // Docusaurus only detects the h1 as the page title if it's at the very top (only imports may come before it)
        throw new Error(
          `${params.filePath}: Missing page title. Move the h1 heading to the top of the document (above any components such as <RebrandingNotice />), or set a title in the front matter.`
        );
      }
      return result;
    },
  },

  staticDirectories: ['static', 'theoplayer/static', 'ads/static', 'adengine/static', 'theoplayer/external/web-ui/docs/static'],

  themeConfig: {
    api: {
      layout: 'modern',
    },

    // TODO OpenGraph image for OptiView?
    // image: 'img/opengraph.png',

    // announcement bar for PR preview only
    announcementBar:
      PR_NUMBER > 0
        ? {
            id: 'pr_preview',
            content: `This is a preview of the documentation website from <a target="_blank" rel="noopener noreferrer" href="${process.env.DOCUSAURUS_PR_URL}">pull request #${PR_NUMBER}</a>.`,
            backgroundColor: '#9cb9c9',
            textColor: '#344a5e',
            isCloseable: false,
          }
        : undefined,

    navbar: {
      title: undefined,
      logo: {
        alt: 'Dolby OptiView',
        src: 'img/dolby-optiview-white.svg',
      },
      items: [
        {
          type: 'custom-platformSidebar',
          docsPluginId: 'theoplayer',
          label: 'Player',
          href: '/theoplayer',
          activeBasePath: '/theoplayer',
          position: 'left',
        } satisfies PlatformSidebarNavbarItemProps,
        {
          type: 'dropdown',
          label: 'Ads',
          position: 'left',
          items: [
            {
              type: 'docSidebar',
              docsPluginId: 'ads',
              sidebarId: 'ads',
              label: 'OptiView Ads',
              activeBasePath: '/ads',
            },
            {
              type: 'docSidebar',
              docsPluginId: 'adengine',
              sidebarId: 'adengine',
              label: 'OptiView Ad Engine',
              activeBasePath: '/ad-engine',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Streaming',
          position: 'left',
          items: [
            {
              type: 'docSidebar',
              docsPluginId: 'theolive',
              sidebarId: 'theolive',
              label: 'Live',
              activeBasePath: '/theolive',
            },
            {
              type: 'docSidebar',
              docsPluginId: 'millicast',
              sidebarId: 'millicast',
              label: 'Real-time',
              activeBasePath: '/millicast',
            },
          ],
        },
        {
          type: 'docsVersionDropdown',
          docsPluginId: 'theoplayer',
          position: 'right',
        },
        {
          type: 'docsVersionDropdown',
          docsPluginId: 'ads',
          position: 'right',
        },
        {
          type: 'docsVersionDropdown',
          docsPluginId: 'theolive',
          position: 'right',
        },
        {
          to: '/theoplayer/faq/how-to-use-ai-coding-assistants',
          label: 'AI coding assistants',
          title: 'Use the documentation with AI coding assistants',
          position: 'right',
          className: 'navbar__ai-link',
        },
      ],
    },
    footer: {
      style: 'light',
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://www.dolby.com/">Dolby Laboratories, Inc. All rights reserved.</a>`,
    },
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['java', 'groovy', 'objectivec', 'brightscript', 'dart', 'bash', 'diff', 'json', 'ruby'],
    },
    docsearch: {
      appId: '7HRS9V6FEL',
      apiKey: '415e178afdd1c3ea819b42fb9a6a1c99',
      indices: [{ name: 'theoplayer' }],
      contextualSearch: true,
      searchPage: {
        path: 'search',
      },
      replaceSearchResultPathname: {
        from: '/docs/',
        to: process.env.DOCUSAURUS_BASE_URL || '/docs/',
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    zoom: {
      selector: '.markdown :not(a, em) > img',
      background: {
        light: 'rgb(255, 255, 255)',
        dark: 'rgb(50, 50, 50)',
      },
      config: {
        // options you can specify via https://github.com/francoischalifour/medium-zoom#usage
      },
    },
  } satisfies Preset.ThemeConfig & DocSearchThemeConfig & OpenApiThemeConfig,
};

function parseDocPath(filePath: string):
  | {
      docPluginId: string;
      version: string | undefined;
      docPath: string;
    }
  | undefined {
  const parts = path.relative(__dirname, filePath).split(path.sep);
  if (parts.length < 2) {
    return;
  }
  if (parts[0].endsWith('_versioned_docs')) {
    // Versioned doc, e.g. "theoplayer_versioned_docs/version_1.x"
    const docPluginId = parts[0].replace('_versioned_docs', '');
    const version = parts[1].replace('version-', '');
    const docPath = parts.slice(2).join('/');
    return { docPluginId, version, docPath };
  } else {
    // Current doc, e.g. "theoplayer"
    const docPluginId = parts[0];
    const docPath = parts.slice(1).join('/');
    return { docPluginId, version: undefined, docPath };
  }
}

function isRelativeUrl(href: string): boolean {
  return href.startsWith('./') || href.startsWith('../');
}

function isMarkdownUrl(href: string): boolean {
  return /\.mdx?(?:#|$)/.test(href);
}

function externalDocUrl(docPath: string): string {
  const match = docPath.match(/\bexternal\/([^/]+)\/(.+)$/);
  if (!match) {
    throw new Error(`Invalid external documentation path: ${docPath}`);
  }
  const [, projectName, externalDocPath] = match;
  return `https://github.com/THEOplayer/${projectName}/blob/-/${externalDocPath}`;
}

function theoLiveV1OpenApiOptions(name: string): OpenApiPlugin.APIOptions {
  return {
    version: 'v1',
    label: 'v1',
    specPath: `theolive_versioned_docs/version-v1/api/${name}.json`,
    outputDir: `theolive_versioned_docs/version-v1/api/${name}`,
    hideSendButton: false,
    sidebarOptions: {
      groupPathsBy: 'tag',
      sidebarCollapsible: true,
    },
    markdownGenerators: openApiLinkRewrite(),
  };
}

export default config;
