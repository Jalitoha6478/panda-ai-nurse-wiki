import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/panda-ai-nurse-wiki/',
  lang: 'zh-CN',
  title: '小熊猫 AI 护士系统',
  titleTemplate: ':title | RMGuard 系统产品文档',
  description: '小熊猫 AI 护士系统（RMGuard）业务逻辑、产品架构与技术规格说明文档',
  vite: {
    resolve: {
      preserveSymlinks: true
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/panda-ai-nurse-wiki/images/logo.png' }]
  ],
  themeConfig: {
    logo: '/images/logo.png',
    siteTitle: '小熊猫 AI 护士 Wiki',
    nav: [
      { text: '首页', link: '/' },
      { text: '系统概述', link: '/business/overview' },
      { text: '业务流程', link: '/business/workflows' },
      { text: '端侧展示', link: '/products/showcase' },
      { text: '核心机制', link: '/tech/moats' },
      { text: '技术栈', link: '/tech/stack' },
      { text: '演进规划', link: '/roadmap/phase2' }
    ],
    sidebar: [
      {
        text: '概述',
        items: [
          { text: '系统首页', link: '/' },
          { text: '01 · 系统概述与协同架构', link: '/business/overview' }
        ]
      },
      {
        text: '业务与产品',
        items: [
          { text: '02 · 核心业务流程说明', link: '/business/workflows' },
          { text: '03 · 各端功能与界面展示', link: '/products/showcase' }
        ]
      },
      {
        text: '技术与架构',
        items: [
          { text: '04 · 核心技术机制', link: '/tech/moats' },
          { text: '05 · 技术栈与组件清单', link: '/tech/stack' }
        ]
      },
      {
        text: '规划',
        items: [
          { text: '06 · 二期演进规划', link: '/roadmap/phase2' }
        ]
      }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: false,
    darkModeSwitchLabel: '明暗主题',
    sidebarMenuLabel: '目录菜单',
    returnToTopLabel: '返回顶部',
    footer: {
      message: '小熊猫 AI 护士系统（RMGuard）产品与技术知识库',
      copyright: '基于仓库源码整理 · 支持顶栏「业务概览 / 技术详解」视图切换'
    }
  }
});
