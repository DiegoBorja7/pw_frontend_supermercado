const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      "^/auth": {
        target: "http://localhost:8082",
        changeOrigin: true,
      },
      "^/api/v1/supermercado": {
        target: "http://localhost:8081",
        changeOrigin: true,
      },
    },
  },
});
