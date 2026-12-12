import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    // Dirección del backend Laravel servido por Apache (XAMPP).
    // Se puede cambiar en el archivo .env (variable BACKEND_URL).
    const backend = env.BACKEND_URL || 'http://localhost/pagina_laravel_react/backend/public';

    return {
        plugins: [react()],
        server: {
            port: 5173,
            proxy: {
                '/api': { target: backend, changeOrigin: true },
            },
        },
    };
});
