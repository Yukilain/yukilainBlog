---
title: 'Tailwind CSS 的妙用'
date: '2023-10-27'
tags: ['CSS', 'Tailwind CSS']
excerpt: '探索 Tailwind CSS 如何通过工具类优先的方法提升你的开发效率和设计灵活性。'
---

## Tailwind CSS 简介

Tailwind CSS 是一个“工具类优先”的 CSS 框架，它提供了一系列底层的 CSS 工具类，让你可以直接在 HTML 中构建任何设计。

### 核心优势

1.  **无需切换上下文**: 你不再需要在 CSS 文件和 HTML 文件之间来回切换。
2.  **高度可定制**: `tailwind.config.js` 文件让你可以轻松定制颜色、间距、字体等。
3.  **性能出色**: 在构建时，它会自动移除所有未使用的 CSS 类，最终的打包文件非常小。

下面是一个使用 Tailwind CSS 的按钮示例:

```html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click me
</button>
```

