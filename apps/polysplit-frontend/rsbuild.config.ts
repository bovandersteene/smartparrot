import { pluginVue } from '@rsbuild/plugin-vue';
import { defineConfig } from '@rsbuild/core';
import tailwindcss from '@tailwindcss/postcss';
import { resolve } from 'node:path';

const workspaceRoot = resolve(__dirname, '../..');

export default defineConfig({
  html: {
    template: './index.html',
  },
  plugins: [pluginVue()],
  tools: {
    postcss: {
      postcssOptions: {
        plugins: [tailwindcss],
      },
    },
    rspack: {
      resolve: {
        alias: {
          '@smartparrot/smartparrot-ui': resolve(workspaceRoot, 'packages/smartparrot-ui/src'),
          '@smartparrot/polysplit-data-access': resolve(workspaceRoot, 'packages/polysplit-data-access/src'),
          '@smartparrot/polysplit-ui': resolve(workspaceRoot, 'packages/polysplit-ui/src'),
          '@smartparrot/polysplit-shared-types': resolve(workspaceRoot, 'packages/polysplit-shared-types/src'),
        },
      },
    },
  },

  source: {
    entry: {
      index: './src/main.ts',
    },
    tsconfigPath: './tsconfig.app.json',
  },
  server: {
    port: 4200,
  },
  output: {
    target: 'web',
    distPath: {
      root: 'dist',
    },
  },
});
