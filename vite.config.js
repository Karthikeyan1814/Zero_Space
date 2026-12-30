import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localContactApiPlugin(mode) {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '');
      if (env.BREVO_API_KEY && !process.env.BREVO_API_KEY) {
        process.env.BREVO_API_KEY = env.BREVO_API_KEY;
      }
      if (env.BREVO_SENDER_EMAIL && !process.env.BREVO_SENDER_EMAIL) {
        process.env.BREVO_SENDER_EMAIL = env.BREVO_SENDER_EMAIL;
      }

      server.middlewares.use('/api/contact', async (req, res) => {
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          req.body = raw;
          const mod = await import('./api/contact.js');
          await mod.default(req, res);
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localContactApiPlugin(mode)],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'lucide-react'],
          'motion-vendor': ['gsap', 'lenis'],
          'three-vendor': ['three'],
        },
      },
    },
  },
}));
