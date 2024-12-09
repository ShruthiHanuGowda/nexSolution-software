// module.exports = {
//   root: true,
//   env: { browser: true, es2020: true },
//   extends: [
//     'eslint:recommended',
//     'plugin:@typescript-eslint/recommended',
//     'plugin:react-hooks/recommended',
//     'plugin:prettier/recommended',
//     'prettier',
//   ],
//   ignorePatterns: ['dist', '.eslintrc.cjs'],
//   parser: '@typescript-eslint/parser',
//   plugins: ['react-refresh', 'simple-import-sort', 'prettier'],
//   rules: {
//     'simple-import-sort/imports': 'error',
//     'simple-import-sort/exports': 'error',
//     'react-hooks/exhaustive-deps': 'off',
//     'react-refresh/only-export-components': [
//       'warn',
//       { allowConstantExport: true },
//     ],
//     'prettier/prettier': ['error', {
//     "endOfLine": "auto"
//   }],
//   },
//   overrides: [
//     {
//       files: ['*.js', '*.jsx', '*.ts', '*.tsx'],
//       rules: {
//         'simple-import-sort/imports': [
//           'error',
//           {
//             groups: [
//               // Packages `react` related packages come first.
//               ['^react', '^@?\\w'],
//               // Internal packages.
//               ['^(@|components)(/.*|$)'],
//               // Internal packages.
//               ['^(@flyksoft)(/.*|$)'],
//               // Side effect imports.
//               ['^\\u0000'],
//               // Parent imports. Put `..` last.
//               ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
//               // Other relative imports. Put same-folder imports and `.` last.
//               ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
//               // Style imports.
//               ['^.+\\.?(css)$'],
//             ],
//           },
//         ],
//       },
//     },
//   ],
// };