import importPlugin from 'eslint-plugin-import';

const plugin = {
  plugins: {
    import: importPlugin,
  },
  rules: {
    /* =========================
     * Import rules (recommended)
     * ========================= */
    'import/no-unresolved': 'error',
    'import/named': 'error',
    'import/default': 'error',
    'import/namespace': 'error',

    /* =========================
     * Order & consistency
     * ========================= */
    'import/order': [
      'error',
      {
        // Keep alias and package imports together as sorted by Prettier.
        groups: [
          'builtin',
          ['external', 'internal', 'type'],
          'parent',
          'sibling',
          'index',
          'object',
        ],
        'newlines-between': 'never',
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
      },
    ],

    'import/newline-after-import': 'error',
    'import/no-duplicates': 'error',

    /* =========================
     * TypeScript-friendly rules
     * ========================= */
    'import/no-named-as-default': 'off',
    'import/no-named-as-default-member': 'off',
  },
};

export default plugin;
