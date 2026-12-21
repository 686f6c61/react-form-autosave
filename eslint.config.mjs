import js from '@eslint/js';
import ts from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [{
  files: ['src/**/*.{ts,tsx}'],
  languageOptions: {
    parser,
    globals: { ...globals.browser, ...globals.node, ...globals.jest },
  },
  plugins: { '@typescript-eslint': ts, react, 'react-hooks': hooks },
  settings: { react: { version: 'detect' } },
  rules: {
    ...js.configs.recommended.rules,
    ...ts.configs['eslint-recommended'].overrides[0].rules,
    ...ts.configs.recommended.rules,
    ...react.configs.recommended.rules,
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
}];
