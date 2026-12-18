import { defineConfig } from "tsup";

export default defineConfig({
   entry: ["src/index.ts"],
   format: ["esm", "cjs"],
   dts: true,
   sourcemap: true,
   clean: true,
   treeshake: true,
   external: ["react", "react-dom", "react/jsx-runtime"],
   // The components use hooks; mark the bundle as client code for React Server Components
   banner: { js: '"use client";' },
});
