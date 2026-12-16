import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import svelte from 'eslint-plugin-svelte'
import globals from 'globals'

export default [
	{ ignores: ['.svelte-kit/', '.vercel/', 'build/'] },
	js.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		// Le site est toujours servi à la racine du domaine : pas besoin de resolve() dans les liens
		rules: { 'svelte/no-navigation-without-resolve': 'off' }
	},
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } }
]
