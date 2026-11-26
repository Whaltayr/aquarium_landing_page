import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves a project site at /<repository-name>/. Use '/' for a custom domain.
  base: '/aquarium_landing_page/',
  plugins: [react(), tailwindcss()],
});
