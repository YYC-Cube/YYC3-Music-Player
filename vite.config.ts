import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',

  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    port: 3066,
    strictPort: true,
    host: true,
  },

  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // rolldown（vite 8）仅接受函数形式 manualChunks（对象形式会报 manualChunks is not a function）
        manualChunks(id: string) {
          if (!id.includes('/node_modules/')) return undefined;
          if (/(?:^|\/)node_modules\/(?:react|react-dom|scheduler)\//.test(id)) return 'react';
          if (/(?:^|\/)node_modules\/(?:motion|framer-motion)\//.test(id)) return 'motion';
          if (/(?:^|\/)node_modules\/@radix-ui\//.test(id)) return 'radix';
          if (/(?:^|\/)node_modules\/(?:recharts|victory-vendor|d3-[a-z-]+|internmap|delaunator|robust-predicates|decimal\.js-light)\//.test(id)) return 'charts';
          if (/(?:^|\/)node_modules\/(?:lucide-react|class-variance-authority|clsx|tailwind-merge)\//.test(id)) return 'ui';
          return undefined;
        },
      },
    },
  },

  assetsInclude: ['**/*.svg', '**/*.csv'],
})
