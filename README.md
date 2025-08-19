# 我的个人博客

这是一个使用 Next.js、TypeScript 和 Tailwind CSS 创建的个人博客。它旨在成为一个快速、现代且易于维护的平台，用于分享想法和见解。

## 功能特性

-   **静态生成**：使用 Next.js 的静态站点生成 (SSG) 功能构建，以实现最佳性能和 SEO。
-   **基于 Markdown**：博客文章使用 Markdown 编写，使内容创作变得简单直观。
-   **使用 Tailwind CSS 设计样式**：利用实用程序优先的 CSS 框架，打造简洁且响应迅速的设计。
-   **TypeScript**：确保类型安全，提升开发体验。
-   **动态路由**：每篇博客文章都会动态生成自己的专属页面。

## 技术栈

-   [Next.js](https://nextjs.org/) - 用于生产环境的 React 框架
-   [React](https://reactjs.org/) - 用于构建用户界面的 JavaScript 库
-   [TypeScript](https://www.typescriptlang.org/) - JavaScript 的类型化超集
-   [Tailwind CSS](https://tailwindcss.com/) - 一个实用程序优先的 CSS 框架
-   [Remark](https://github.com/remarkjs/remark) - 一个强大的 Markdown 处理器

## 开始使用

请按照以下说明在你的本地计算机上获取并运行该项目的副本，以便进行开发和测试。

### 环境要求

你需要在计算机上安装 [Node.js](https://nodejs.org/)（推荐 18.x 或更高版本）和 npm。

### 安装步骤

1.  **克隆仓库：**

    ```bash
    git clone https://github.com/your-username/my-blog.git
    cd my-blog
    ```

2.  **安装依赖：**

    ```bash
    npm install
    ```

3.  **运行开发服务器：**

    ```bash
    npm run dev
    ```

    在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果。

## 内容管理

管理博客文章非常简单：

-   **创建新文章**：在 `posts/` 目录下添加一个新的 `.md` 文件。
-   **编辑文章**：直接修改相应的 Markdown 文件。
-   **删除文章**：从 `posts/` 目录中删除该文件。

### 文章元数据

每篇 Markdown 文件的开头都应包含一个 YAML front matter 块，用于定义文章的元数据。

示例：

```markdown
---
title: '我的第一篇文章'
date: '2023-10-27'
tags: ['Next.js', 'Web 开发']
excerpt: '这是我第一篇文章的简短摘要。'
---

你的文章正文内容，使用 Markdown 格式编写。
```

## 部署

部署 Next.js 应用最简单的方法是使用由 Next.js 创建者提供的 [Vercel 平台](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)。

更多详情请查阅 [Next.js 部署文档](https://nextjs.org/docs/deployment)。
