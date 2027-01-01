import { bindings, defineConfig } from "cf/config"

export default defineConfig({
	worker: {
		name: "site-template",
		compatibilityDate: "2026-12-17",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		observability: {
			enabled: true
		},
		env: {
			DB: bindings.d1({ name: "site-template" })
		}
	}
})
