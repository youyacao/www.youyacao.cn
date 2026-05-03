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
        // 与仓库中 src/data/youyacao.sqlite 一致，部署 git pull 后库随代码更新
        SQLITE_PATH: "src/data/youyacao.sqlite",
      },
      instances: 1,
      autorestart: true,
      watch: false,
    },
  ],
};
