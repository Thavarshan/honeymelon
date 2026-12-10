import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import { defineConfig, type PluginOption } from 'vite';

// https://vite.dev/config/
export default defineConfig({
    // `@tailwindcss/vite` is hoisted to the monorepo root and is typed against
    // the desktop app's Vite copy, so cast the array to this workspace's
    // PluginOption type. Plugin objects are runtime-compatible.
    plugins: [vue(), tailwindcss()] as PluginOption[],
    resolve: {
        alias: {
            '@': resolve(__dirname, './src'),
        },
    },
});
