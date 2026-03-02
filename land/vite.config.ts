import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  resolve: {
    // Ensure Vite knows what extensions to look for when extension is omitted
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'], 
  }
});