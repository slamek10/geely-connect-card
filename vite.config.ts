import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	plugins: [
		svelte({
			compilerOptions: {
				css: 'injected'
			}
		})
	],
	build: {
		lib: {
			entry: 'src/index.svelte.ts',
			formats: ['es'],
			fileName: () => 'geely-connect-card.js'
		},
		outDir: 'dist',
		emptyOutDir: true,
		assetsInlineLimit: 250000,
		cssCodeSplit: false,
		minify: 'esbuild',
		target: 'es2022',
		rollupOptions: {
			output: {
				inlineDynamicImports: true
			}
		}
	}
});
