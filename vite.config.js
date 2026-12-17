import { defineConfig } from 'vite'
export default defineConfig({base:'./',build:{rollupOptions:{input:{home:'index.html',kanban:'kanban/index.html',poll:'poll/index.html'}}}})
