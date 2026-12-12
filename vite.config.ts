import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function detectFounderPhotos() {
  const foundersDir = path.resolve(__dirname, 'public/images/founders');
  const keys = ['suprit', 'raj', 'gurudas'];
  const exts = ['.jpg', '.jpeg', '.png', '.webp'];
  const result: Record<string, string | null> = {};

  for (const key of keys) {
    let found: string | null = null;
    for (const ext of exts) {
      const candidate = path.join(foundersDir, `${key}${ext}`);
      if (fs.existsSync(candidate)) {
        found = `/images/founders/${key}${ext}`;
        break;
      }
    }
    result[key] = found;
  }
  return result;
}

function devContactApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'wts-dev-contact-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) {
          next();
          return;
        }
        const handlerPath = path.resolve(__dirname, 'server/contactHandler.mjs');
        if (!fs.existsSync(handlerPath)) {
          next();
          return;
        }
        const { handleContactRequest } = (await import(
          /* @vite-ignore */ pathToFileURL(handlerPath).href
        )) as {
          handleContactRequest: (
            req: IncomingMessage,
            res: ServerResponse,
            env: Record<string, string | undefined>
          ) => Promise<boolean>;
        };
        const handled = await handleContactRequest(req, res, { ...process.env, ...env });
        if (!handled) {
          next();
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');

  return {
    plugins: [react(), tailwindcss(), devContactApiPlugin(env)],
    define: {
      __FOUNDER_PHOTOS__: JSON.stringify(detectFounderPhotos()),
    },
    server: {
      port: 5173,
    },
  };
});
