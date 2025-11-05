// functions/eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
    {
        ignores: ['lib/**', '**/*.js', '**/*.d.ts'],
    },
    {
        files: ['**/*.ts'],
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended,
        ],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
            parser: tseslint.parser,
            parserOptions: {
                project: './tsconfig.json',
            },
        },
        rules: {
            'quotes': ['error', 'single'],
            'indent': ['error', 2],
            'object-curly-spacing': ['error', 'always'],
            'max-len': ['error', {
                'code': 120,
                'ignoreComments': true,
                'ignoreStrings': true,
                'ignoreTemplateLiterals': true
            }],
            'no-console': 'off',
            '@typescript-eslint/no-unused-vars': 'warn',
        },
    }
);