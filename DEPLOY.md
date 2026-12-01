# 部署到 Cloudflare

线上地址：https://ac-tech-website.abroad186.workers.dev

## 自动部署

向 `main` 推送代码时，GitHub Actions 的 `deploy-cloudflare.yml` 会构建静态站点并部署到 Cloudflare Worker `ac-tech-website`。无需 GitHub Pages。

仓库 Actions Secrets：

- `CLOUDFLARE_ACCOUNT_ID`：目标 Cloudflare 账户 ID。
- `CLOUDFLARE_API_TOKEN`：只针对 `ac-tech-website` Worker 的 Editor API Token。

## 本地构建

```bash
pnpm install --frozen-lockfile
pnpm exec next build
```

构建目录为 `out/`，Wrangler 通过 `wrangler.jsonc` 配置发布静态资源。
