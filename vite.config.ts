import svgr from "vite-plugin-svgr";
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    svgr()
  ],
   server: {
    port: 3000,
    host: true,
     allowedHosts: [
      'diaspora-uo0f.onrender.com',
      "*"
    ]
  }
})


