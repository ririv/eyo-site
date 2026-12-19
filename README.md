# Eyo 官网

英文首页：https://ririv.github.io/eyo-site/

中文首页：https://ririv.github.io/eyo-site/zh/

本仓库只包含静态网站及浏览器互动示例，不包含应用源代码或安装包。示例不连接模型，也不请求设备权限。

## 开发

使用 Node.js 24 和 npm。安装依赖后执行 `npm run dev`，访问终端提供的地址下的 `/eyo-site/`。

- `npm ci`：根据锁文件安装依赖。
- `npm run check`：检查类型和模板。
- `npm run build`：生成静态页面至 `dist/`。
- `npm run preview`：本地验证构建结果。

## 发布

推送到 `main` 后，GitHub Actions 检查并构建两种语言的页面，通过 GitHub Pages 发布。站点路径由 `astro.config.mjs` 配置。

首个公开安装包发布时，同步更新 `src/components/Home.astro` 中的发布说明、常见问题和下载链接。
