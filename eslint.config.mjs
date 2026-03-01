import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import reactPlugin from 'eslint-plugin-react';
import hooksPlugin from 'eslint-plugin-react-hooks';
import unusedImports from 'eslint-plugin-unused-imports';
import ts from 'typescript-eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['**/.next/**', '**/node_modules/**'], 
  },

  js.configs.recommended,
  ...ts.configs.recommended,

  {
    files: ['**/*.{js,jsx,ts,tsx,mjs}'],
    plugins: {
      '@next/next': nextPlugin,
      react: reactPlugin,
      'react-hooks': hooksPlugin,
      'unused-imports': unusedImports, // 追加
    },
    languageOptions: { // rules の外に出す
      parser: ts.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      ...hooksPlugin.configs.recommended.rules,

      // 重複を防ぐため標準はオフ
      '@typescript-eslint/no-unused-vars': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',

      // 未使用インポート・変数を一括管理
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
           // 「_」から始まる引数を無視
          argsIgnorePattern: '^_',
          // catch(_) 等を無視
          caughtErrorsIgnorePattern: '^_',
          // [_, second] 等の分割代入を無視
          destructuredArrayIgnorePattern: '^_',
        },
      ],
    },
  },
];