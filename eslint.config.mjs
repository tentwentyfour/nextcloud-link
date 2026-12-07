import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [
  {
    ignores: ['lib/', 'dist/', 'build/', 'compiled/', 'bundle/', 'node_modules/', 'package.json'],
  },
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.eslint.json',
      },
      globals: {
        // Jest globals
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        fail: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        // Node.js globals
        console: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        setTimeout: 'readonly',
        setInterval: 'readonly',
        clearTimeout: 'readonly',
        clearInterval: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-this-alias': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',

      'prefer-arrow-callback': 'off',
      'no-plusplus': 'off',
      'object-curly-spacing': 'off',
      'arrow-parens': 'off',
      'comma-dangle': 'off',
      'indent': 'off',
      'no-console': 'off',
      'no-unused-expressions': 'off',
      'no-redeclare': 'off',
      'object-curly-newline': 'warn',
      'no-prototype-builtins': 'warn',
      'quotes': 'off',
      'prefer-const': 'warn',
      'no-async-promise-executor': 'warn',
      'no-constant-condition': 'warn',

      'max-len': [
        'warn',
        { code: 140, tabWidth: 2, ignoreUrls: true },
      ],

      'no-multiple-empty-lines': ['error', { max: 2, maxEOF: 1 }],

      'no-use-before-define': ['warn', { functions: false }],

      'no-restricted-properties': [
        'error',
        { property: 'lenght' },
      ],

      'no-mixed-operators': [
        'error',
        { allowSamePrecedence: true },
      ],

      'no-underscore-dangle': [
        'warn',
        {
          allow: ['__', '_id', '_watcher'],
        },
      ],
    },
  },
];
