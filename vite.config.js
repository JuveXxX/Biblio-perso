import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
  	host: true, // on expose le serveur sur le réseau local
  	strictPort: true,
  	hmr: {
  		clientPort: 5173,
  	},
  },
});
