import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const developmentApiProxy = {
  "/api": {
    target: "http://127.0.0.1:4000",
    changeOrigin: true
  }
};
const productionApiProxy = {
  "/api": {
    target: "http://127.0.0.1:4173",
    changeOrigin: true
  }
};

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    proxy: developmentApiProxy
  },
  preview: {
    host: "127.0.0.1",
    port: 4174,
    strictPort: true,
    proxy: productionApiProxy
  }
});
