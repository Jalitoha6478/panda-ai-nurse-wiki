# 小熊猫AI护士 · 商业与技术全景 Wiki 规范 (`panda-ai-nurse-wiki / AGENTS.md`)

> 本文件为独立仓库 [`Jalitoha6478/panda-ai-nurse-wiki`](https://github.com/Jalitoha6478/panda-ai-nurse-wiki) 的写作与工程规范；跨仓全局红线与接口/设计令牌唯一真源见主仓 [`Jalitoha6478/rmguard-backend`](https://github.com/Jalitoha6478/rmguard-backend)（[`AGENTS.md`](https://github.com/Jalitoha6478/rmguard-backend/blob/main/AGENTS.md)）。

---

## 一、目录结构与职责边界

- `docs/.vitepress/`：`config.mts`（`base: '/panda-ai-nurse-wiki/'`）与 `theme/` 自定义组件（双视图切换、`PandaCallout`、`TechDetail`、`StatusBadge` 等）。
- `docs/{index.md,business/,products/,tech/,roadmap/}`：站点正文内容（含业务概览与技术详解双层信息）。
- `docs/public/images/`：站点 Logo、压缩后的小熊猫AI护士形象与脱敏产品截图。
- `scripts/`：`verify-wiki.mjs`（图片资产检查与站点预览自检）与 `capture-admin-screenshots.mjs`（管理端截图采集）。
- `.github/workflows/deploy.yml`：GitHub Pages 自动构建与发布流水线（Node 22）。

---

## 二、Wiki 内容与安全硬性红线

1. **双视图写作约定**：面向业务/合作方的通俗说明放在主视图，底层代码路径、字段与架构细节包裹在 `<TechDetail>` 组件中。
2. **严格脱敏与零密钥**：文档正文、代码示例及 `docs/public/images/` 截图严禁暴露真实个人姓名/手机号/住址/身份证号，以及任何真实 API Key、JWT Secret 或加密密钥。
3. **跨仓引用规范**：Wiki 仓库内部页面间使用 VitePress 站内路径；若引用代码仓库文件，必须使用完整 GitHub URL（禁止使用 `../` 或本地磁盘绝对路径如 `e:\...`）。
4. **品牌统一**：全站统一使用 **小熊猫AI护士**（`AI` 大写）。

---

## 三、校验命令与仓库卫生

```bash
npm run docs:build
node scripts/verify-wiki.mjs
```

- 严禁提交 `node_modules/`、`docs/.vitepress/cache/`、`docs/.vitepress/dist/`、`.DS_Store` 及任何临时 `.env` / 截图日志。
- 若更新了 `docs/public/images/` 资源，需同步确认 `scripts/verify-wiki.mjs` 中的资产校验清单。

---

## 四、跨仓权威文档索引

- 主仓工程总纲：[`rmguard-backend / AGENTS.md`](https://github.com/Jalitoha6478/rmguard-backend/blob/main/AGENTS.md)
- 统一 REST + WebSocket 接口契约：[`rmguard-backend / docs/api-contract.md`](https://github.com/Jalitoha6478/rmguard-backend/blob/main/docs/api-contract.md)
- 设计令牌唯一真源（v2.0.0）：[`rmguard-backend / design-tokens/tokens.json`](https://github.com/Jalitoha6478/rmguard-backend/blob/main/design-tokens/tokens.json)
- 老人端安卓 App 规范：[`rmguardtest / AGENTS.md`](https://github.com/Jalitoha6478/rmguardtest/blob/main/AGENTS.md)
- 家属端小程序规范：[`rmguard-miniprogram / AGENTS.md`](https://github.com/Jalitoha6478/rmguard-miniprogram/blob/main/AGENTS.md)
