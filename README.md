# 小熊猫AI护士 · 商业与技术全景 Wiki (`panda-ai-nurse-wiki`)

基于 VitePress 1.6 + Vue 3 构建的产品全景与技术架构文档站，支持 **「业务概览 / 技术详解」双视图切换**，面向业务合作方与技术评估团队展示「小熊猫AI护士（RMGuard）」的全端业务流程、安全护栏与演进规划。

---

## 多仓库生态导航

| 仓库定位 | GitHub 仓库 | 主要内容 |
| :--- | :--- | :--- |
| **统一后台 + 网页管理端 + 契约/令牌主仓** | [`Jalitoha6478/rmguard-backend`](https://github.com/Jalitoha6478/rmguard-backend) | 统一后端 API/WS、管理后台、`design-tokens` 与接口文档真源 |
| **老人端安卓 App** | [`Jalitoha6478/rmguardtest`](https://github.com/Jalitoha6478/rmguardtest) | Flutter 3.47 + Kotlin 原生四重锁屏语音唤醒引擎 |
| **家属端微信小程序** | [`Jalitoha6478/rmguard-miniprogram`](https://github.com/Jalitoha6478/rmguard-miniprogram) | 原生微信小程序（扫码建档 / 健康看板 / 计划 / 告警） |
| **商业与技术全景 Wiki** | [`Jalitoha6478/panda-ai-nurse-wiki`](https://github.com/Jalitoha6478/panda-ai-nurse-wiki)（当前仓库） | VitePress 双视图（业务概览 / 技术详解）产品与技术站 |

---

## 目录结构

```text
panda-ai-nurse-wiki/
├── .github/workflows/deploy.yml        # GitHub Pages 自动构建与部署流水线（Node 22）
├── AGENTS.md                           # Wiki 仓库写作、脱敏与校验规范
├── README.md                           # 本文件
├── package.json                        # VitePress 与 Playwright 截图脚本依赖
├── docs/
│   ├── .vitepress/                     # VitePress 站点配置（base: /panda-ai-nurse-wiki/）与自定义主题组件
│   ├── index.md                        # 文档站首页
│   ├── business/                       # 系统概述与核心业务流程（overview.md、workflows.md）
│   ├── products/                       # 各端功能与界面展示（showcase.md）
│   ├── tech/                           # 核心机制与技术栈（moats.md、stack.md）
│   ├── roadmap/                        # Phase 2 演进规划（phase2.md）
│   └── public/images/                  # 脱敏截图、小熊猫角色形象与站点 Logo
└── scripts/
    ├── verify-wiki.mjs                 # 静态图片资产检查与预览页面自动验证脚本
    └── capture-admin-screenshots.mjs   # 网页管理端脱敏截图采集脚本
```

---

## 本地预览、校验与部署

```bash
npm install

# 启动本地热更新预览
npm run docs:dev

# 构建静态站点（输出至 docs/.vitepress/dist/）
npm run docs:build

# 预览构建产物
npm run docs:preview

# 运行静态资产与站点预览自动化校验（需已安装依赖并先执行 docs:build）
node scripts/verify-wiki.mjs
```

### GitHub Pages 自动部署
- 推送到 `main` 分支（或手动触发工作流）时，`.github/workflows/deploy.yml` 会使用 Node.js 22 执行 `npm ci && npm run docs:build`，并将 `docs/.vitepress/dist` 自动部署到 GitHub Pages。
