import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace this with the actual URL of your backend API
const actualApiUrl = 'http://34.68.98.40:8000'; 
// Or if you are running the backend locally: 'http://localhost:8000'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // The key '/api' is the same as your API_BASE_URL.
      // It tells Vite to proxy any request that starts with /api.
      '/api': {
        // The target is your actual backend server.
        target: actualApiUrl,
        // This is crucial for the backend to correctly process the request.
        changeOrigin: true,
        // This removes the '/api' prefix before sending the request to your backend.
        // e.g., a request to '/api/auth/login' becomes '/auth/login' on the backend.
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})