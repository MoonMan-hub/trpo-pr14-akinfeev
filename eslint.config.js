import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'node_modules/'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  // Исключение: корневой компонент по соглашению называется App (одно слово)
  { rules: { 'vue/multi-word-component-names': ['error', { ignores: ['App'] }] } }
]
