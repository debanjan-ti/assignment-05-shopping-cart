import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/assignment-05-shopping-cart/',
  plugins: [react()],
});
