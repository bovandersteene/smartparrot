import nx from '@nx/eslint-plugin';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/out-tsc',
      '**/vitest.config.*.timestamp*',
      '**/vite.config.*.timestamp*',
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx', '**/*.vue'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            // type-layer rules
            { sourceTag: 'type:util',    onlyDependOnLibsWithTags: ['type:util'] },
            { sourceTag: 'type:backend', onlyDependOnLibsWithTags: ['type:util'] },
            { sourceTag: 'type:ui',      onlyDependOnLibsWithTags: ['type:util', 'type:ui'] },
            // scope rules — polysplit can use smartparrot libs, not the reverse
            { sourceTag: 'scope:polysplit',   onlyDependOnLibsWithTags: ['scope:polysplit', 'scope:smartparrot'] },
            { sourceTag: 'scope:smartparrot', onlyDependOnLibsWithTags: ['scope:smartparrot'] },
          ],
        },
      ],
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    // Override or add rules here
    rules: {},
  },
];
