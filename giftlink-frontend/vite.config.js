import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The components use CRA-style .js extensions that contain JSX, so esbuild is
// configured to treat .js files under src/ as JSX.
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ })],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  server: {
    port: 3000,
  },
});
