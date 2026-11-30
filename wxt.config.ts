import { defineConfig } from 'wxt';
import vue from '@vitejs/plugin-vue';

// See https://wxt.dev/api/config.html
export default defineConfig({
  vite: () => ({
    plugins: [vue()],
  }),
  zip: {
    excludeSources: ['AGENTS.md', 'docs/**', '.env*'],
  },
  manifest: ({ browser }) => ({
    name: 'PageSpec — Web PRD, Design & API to Markdown',
    short_name: 'PageSpec',
    description: 'Extract web PRDs, interactive prototypes, UI design artboards, and API specs into local Markdown bundles for AI coding agents.',
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'pagespec@balmjs.com',
              strict_min_version: '140.0',
              data_collection_permissions: {
                required: ['none'],
              },
            },
          },
        }
      : {}),
    permissions: [
      'activeTab',
      'storage',
      'downloads',
      'webNavigation',
      'scripting',
      ...(browser === 'firefox' ? [] : ['sidePanel']),
    ],
    host_permissions: ['<all_urls>'],
    action: {
      default_title: 'PageSpec',
      default_popup: 'entrypoints/popup/index.html',
      default_icon: {
        16: '/icons/icon-16.png',
        32: '/icons/icon-32.png',
        48: '/icons/icon-48.png',
        128: '/icons/icon-128.png',
      },
    },
    icons: {
      16: '/icons/icon-16.png',
      32: '/icons/icon-32.png',
      48: '/icons/icon-48.png',
      128: '/icons/icon-128.png',
    },
  }),
});
