// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     proxy: {
//       "/graphql": {
//         target: "https://edtech-api-ahh0.onrender.com",
//         changeOrigin: true,
//         secure: true,
//         ws: false,
//         rewrite: (path) => path,
//         configure: (proxy, options) => {
//           proxy.on("error", (err, req, res) => {
//             console.error("Proxy error:", err);
//           });
//           proxy.on("proxyRes", (proxyRes, req, res) => {
//             console.log("Proxy response status:", proxyRes.statusCode);
//           });
//         },
//       },
//     },
//   },
// });

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [react()],
    server: {
      port: "5174",
      allowedHosts: ["privacy.civilpromo.com"],
    },
  };
});
