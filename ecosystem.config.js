module.exports = {
  apps: [
    {
      name: "youyacao-web",
      cwd: "/www/wwwroot/www.youyacao.cn",
      script: "node_modules/.bin/next",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 14678,
      },
      instances: 1,
      autorestart: true,
      watch: false,
    },
  ],
};
