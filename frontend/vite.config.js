import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: '0.0.0.0', // Permite conexões de todos os IPs
    port: 5173, // Porta que o Vite vai escutar
    strictPort: true, // Garante que a porta será utilizada
  },
})
