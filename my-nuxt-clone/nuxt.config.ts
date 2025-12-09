import "./lib/env";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: ["@nuxt/eslint"],
	devtools: { enabled: true },
	css: ["@picocss/pico"],
	compatibilityDate: "2024-11-01",
	vite: {
		resolve: {
			alias: {
				"@": "/",
			},
		},
		optimizeDeps: {
			exclude: ["vue"],
		},
		server: {
			fs: {
				strict: false,
			},
		},
	},
	eslint: {
		config: {
			stylistic: {
				semi: true,
				quotes: "double",
				commaDangle: "always-multiline",
				indent: "tab",
			},
		},
	},
});
