// eslint.config.js

import { defineConfig } from 'eslint/config';
// import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier/recommended';

// Note the `/flat` suffix here, the difference from default entry is that
// `/flat` added `name` property to the exported object to improve
// [config-inspector](https://eslint.org/blog/2024/04/eslint-config-inspector/) experience.
// import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  {
    files: ['**/*.js'],
    extends: [
      // 'js/recommended'
      // 'eslint:recommended',
			// 'plugin:prettier/recommended'
      prettier
    ],
    // plugins: [
		// 	prettier
		// ],
    rules: {
      'no-unused-vars': 'warn',
      'prefer-const': 'error',
      // 'prettier/prettier': 'error'
    }
  }
]);
