import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    // Dirección del backend Laravel servido por Apache (XAMPP).
    const backend = env.BACKEND_URL || 'http://localhost/backend/public';

    return {
        plugins: [react()],
        server: {
            port: 5173,
            // Las peticiones del navegador a /api se reenvían al backend,
            // así no hay problemas de CORS durante el desarrollo.
            proxy: {
                '/api': { target: backend, changeOrigin: true },
            },
        },
    };
});
