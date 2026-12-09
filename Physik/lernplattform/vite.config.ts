import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

function serveOriginalMaterials(): Plugin {
  const parentDir = path.resolve(__dirname, '..');
  const mimeTypes: Record<string, string> = {
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.pdf': 'application/pdf',
    '.md': 'text/markdown; charset=utf-8',
  };

  return {
    name: 'serve-original-materials',
    configureServer(server) {
      server.middlewares.use('/originals', (req, res, next) => {
        if (!req.url) return next();
        const decoded = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
        const resolved = path.resolve(parentDir, decoded);
        if (!resolved.startsWith(parentDir)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }
        if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
          const ext = path.extname(resolved).toLowerCase();
          res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
          fs.createReadStream(resolved).pipe(res);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveOriginalMaterials()],
  server: {
    port: 5173,
    fs: {
      allow: ['..'],
    },
  },
});
