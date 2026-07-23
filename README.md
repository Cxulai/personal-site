# 个人网站使用手册

你的 QQ 空间风格个人网站。Markdown 驱动内容，GitHub + Vercel 自动部署。

**线上地址**: https://personal-site-lake-pi.vercel.app
**代码仓库**: https://github.com/Cxulai/personal-site

---

## 目录

- [快速开始](#快速开始)
- [内容管理](#内容管理)
  - [修改个人信息](#修改个人信息)
  - [写博客](#写博客)
  - [发说说](#发说说)
  - [添加项目](#添加项目)
  - [添加照片](#添加照片)
  - [管理留言](#管理留言)
- [自定义设置](#自定义设置)
  - [换头像和 Banner](#换头像和-banner)
  - [换音乐](#换音乐)
  - [换配色](#换配色)
  - [绑定自定义域名](#绑定自定义域名)
- [本地开发](#本地开发)
- [文件结构](#文件结构)
- [常见问题](#常见问题)

---

## 快速开始

网站上线后，更新内容的流程永远是三步：

```bash
cd ~/Desktop/personal-site

# 1. 编辑内容文件（看下面各节）
# 2. 提交
git add -A
git commit -m "更新内容"

# 3. 推送（自动部署）
git push
```

推送后等 1-2 分钟，网站自动更新。

> **注意**: 如果网络连不上 GitHub，push 前先执行 `git config http.sslVerify false`，push 完执行 `git config --unset http.sslVerify` 恢复。

---

## 内容管理

所有内容都是 Markdown 文件，存放在 `content/` 目录下。格式 = 顶部 frontmatter（YAML 配置）+ 下方正文（Markdown）。

### 修改个人信息

编辑 `content/about.md`：

```yaml
---
name: 你的名字                    # ← 改这里
avatar: /images/avatar.jpg        # ← 头像路径
signature: "你的个性签名"          # ← 改这里
skills:                            # ← 你的技能标签
  - TypeScript
  - React
  - Next.js
  - Python
social:                            # ← 社交链接
  github: https://github.com/Cxulai
  email: mailto:your@email.com
  bilibili: https://space.bilibili.com/xxx   # 可加任意平台
---

这里写自我介绍，支持 Markdown。

可以分段、加链接、放图片。
```

### 写博客

在 `content/posts/` 下创建新 `.md` 文件，文件名就是 URL（建议英文+连字符）：

```bash
vim content/posts/my-first-post.md
```

```yaml
---
title: 我的第一篇文章
date: 2026-07-25
cover: /images/photos/cover.jpg    # 可选，封面图
tags:                               # 标签，用于筛选
  - 生活
  - 技术
excerpt: 这篇文章讲的是...          # 摘要，显示在卡片上
---

## 正文开始

这里写 Markdown。支持所有 Markdown 语法：

- **粗体**
- *斜体*
- [链接](https://example.com)
- ![图片](/images/photos/xxx.jpg)

### 代码块

```python
print("hello world")
```

> 引用块

1. 有序列表
2. 第二项
```

**Frontmatter 字段说明**:

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | 是 | 文章标题 |
| `date` | 是 | 日期，格式 `YYYY-MM-DD` |
| `cover` | 否 | 封面图路径，图片放 `public/images/` 下 |
| `tags` | 否 | 标签列表，用于博客页筛选 |
| `excerpt` | 否 | 摘要，不写则卡片不显示摘要 |

### 发说说

在 `content/notes/` 下创建 `.md` 文件。说说是短文字，不需要标题和标签：

```bash
vim content/notes/today.md
```

```yaml
---
date: 2026-07-25 22:30
---

今天天气很好，出门拍了些照片。晚上写了会代码，感觉很充实。
```

说说的文件名叫什么无所谓，只用于标识。日期格式 `YYYY-MM-DD HH:MM`。

### 添加项目

编辑 `content/projects.md`：

```yaml
---
projects:
  - title: 个人网站
    description: Next.js + Tailwind CSS 构建的 QQ 空间风格个人网站
    url: https://personal-site-lake-pi.vercel.app
    github: https://github.com/Cxulai/personal-site
    image: /images/photos/project-1.jpg    # 可选
    tags:
      - Next.js
      - TypeScript
  - title: 另一个项目
    description: 项目描述
    github: https://github.com/Cxulai/another
    tags:
      - Python
---
```

`url` 和 `image` 都是可选的，没有就不显示。

### 添加照片

两步走：

**第一步** — 把图片文件放到 `public/images/photos/`：

```bash
cp ~/Pictures/sunset.jpg public/images/photos/
```

**第二步** — 在 `content/photos/` 创建对应的元数据文件：

```bash
vim content/photos/sunset.md
```

```yaml
---
title: 日落
date: 2026-07-25
description: 傍晚在阳台拍的日落，天空橙红色很美。
image: sunset.jpg          # ← 指向 public/images/photos/ 下的文件名
---
```

> **关键**: `image` 字段的值要和 `public/images/photos/` 下的文件名完全一致（包括大小写和扩展名）。

### 管理留言

留言存在 GitHub Issues 里，标签 `guestbook`。

- **查看留言**: 直接打开网站 `/guestbook` 页面
- **删除留言**: 去 https://github.com/Cxulai/personal-site/issues → 找到对应 Issue → Close issue
- **回复留言**: 去 GitHub Issue 页面评论即可

---

## 自定义设置

### 换头像和 Banner

直接替换 `public/images/` 下的文件，保持文件名不变：

```bash
# 换头像
cp ~/Pictures/my-face.jpg public/images/avatar.jpg

# 换 Banner（可选，不换就用渐变色）
cp ~/Pictures/my-banner.jpg public/images/banner.jpg
```

如果 Banner 改名了，需要同步修改 `src/components/Banner.tsx`（如果你没引用 banner 文件，渐变背景也够用）。

### 换音乐

编辑 `src/app/music/page.tsx`，找到两处 iframe 的 `src`，替换其中的 ID：

```html
<!-- 歌单：把 YOUR_PLAYLIST_ID 换成你的歌单 ID -->
<iframe src="https://music.163.com/outchain/player?type=0&id=你的歌单ID&auto=0&height=430" />

<!-- 单曲：把 YOUR_SONG_ID 换成你的歌曲 ID -->
<iframe src="https://music.163.com/outchain/player?type=2&id=你的歌曲ID&auto=0&height=66" />
```

**如何获取网易云音乐 ID**：
1. 打开网易云音乐网页版
2. 进入你的歌单 → URL 里 `playlist?id=` 后面的数字就是歌单 ID
3. 进入某首歌 → URL 里 `song?id=` 后面的数字就是歌曲 ID

或者把整段 iframe 换成 QQ 音乐、B站等其他平台的外链播放器。

### 换配色

编辑 `src/styles/globals.css`，修改 `@theme` 块里的颜色值：

```css
@theme {
  --color-primary: #FF6B35;       /* 主色：按钮、链接、标签 */
  --color-bg: #FFFAF5;            /* 页面背景 */
  --color-card: #FFFFFF;          /* 卡片背景 */
  --color-text: #2D2420;          /* 文字主色 */
  --color-text-muted: #8B7E74;    /* 文字辅色（日期、描述） */
}
```

改完后 push，自动生效。

### 绑定自定义域名

如果你有自己的域名（比如 `cxulai.me`）：

1. 打开 https://vercel.com/cao3/personal-site
2. Settings → Domains → 输入你的域名
3. 按提示去域名服务商添加 DNS 记录（CNAME 指向 `cname.vercel-dns.com`）
4. 更新环境变量 `NEXT_PUBLIC_SITE_URL` 为新域名：

```bash
cd ~/Desktop/personal-site
echo "NEXT_PUBLIC_SITE_URL=https://你的域名" | vercel env add NEXT_PUBLIC_SITE_URL production
```

---

## 本地开发

在本地预览修改，确认无误再 push：

```bash
cd ~/Desktop/personal-site
npm run dev
```

打开 http://localhost:3000 预览。

```bash
# 运行测试
npx vitest run

# 类型检查
npx tsc --noEmit

# 生产构建（模拟线上）
npm run build
```

---

## 文件结构

```
personal-site/
├── content/                     ← 📝 所有内容在这里
│   ├── about.md                 ← 个人信息
│   ├── posts/                   ← 博客文章
│   │   └── hello-world.md
│   ├── notes/                   ← 说说
│   │   └── first-note.md
│   ├── projects.md              ← 项目列表
│   └── photos/                  ← 照片元数据
│       └── sample.md
├── public/                      ← 🖼 静态文件
│   ├── images/
│   │   ├── avatar.jpg           ← 头像（替换它）
│   │   ├── banner.jpg           ← Banner（可选替换）
│   │   └── photos/              ← 照片原图放这里
│   │       └── sample.jpg
│   └── music/                   ← 本地 mp3（可选）
├── src/
│   ├── app/                     ← 页面路由
│   │   ├── layout.tsx           ← 全局布局（导航+页脚+字体）
│   │   ├── page.tsx             ← 首页
│   │   ├── about/page.tsx       ← 关于我
│   │   ├── blog/
│   │   │   ├── page.tsx         ← 博客列表
│   │   │   └── [slug]/page.tsx  ← 博客详情
│   │   ├── notes/page.tsx       ← 说说
│   │   ├── projects/page.tsx    ← 项目
│   │   ├── photos/page.tsx      ← 照片墙
│   │   ├── guestbook/page.tsx   ← 留言板
│   │   ├── music/page.tsx       ← 音乐
│   │   ├── sitemap.ts           ← SEO 站点地图
│   │   ├── robots.ts            ← SEO robots.txt
│   │   └── api/guestbook/route.ts ← 留言板 API
│   ├── components/              ← 可复用组件
│   │   ├── Navbar.tsx           ← 顶部导航
│   │   ├── Footer.tsx           ← 页脚
│   │   ├── Card.tsx             ← 卡片组件
│   │   ├── Banner.tsx           ← 首页 Banner
│   │   ├── HomeSection.tsx      ← 首页分区
│   │   ├── PhotoGrid.tsx        ← 照片网格
│   │   ├── Lightbox.tsx         ← 灯箱弹窗
│   │   ├── GuestbookForm.tsx    ← 留言表单
│   │   └── MusicPlayer.tsx      ← 音乐播放器（预留）
│   ├── lib/                     ← 工具函数
│   │   ├── types.ts             ← TypeScript 类型定义
│   │   ├── markdown.ts          ← Markdown 解析
│   │   └── github.ts            ← GitHub API 封装
│   └── styles/
│       └── globals.css          ← 全局样式 + 配色
├── .env.local                   ← 本地环境变量（不上传 git）
├── tailwind.config.ts           ← Tailwind 配置
├── next.config.ts               ← Next.js 配置
└── package.json                 ← 依赖列表
```

---

## 常见问题

### Q: push 报 SSL 错误？

```bash
git config http.sslVerify false
git push
git config --unset http.sslVerify
```

### Q: 怎么删博客？

直接删掉 `content/posts/` 下对应的 `.md` 文件，push 即可。

### Q: 留言板不显示？

检查两件事：
1. Vercel 环境变量 `GITHUB_TOKEN` 是否设了
2. GitHub Token 是否过期（去 https://github.com/settings/tokens 检查）

### Q: 图片不显示？

确认：
- 图片放在 `public/images/` 下
- 引用路径以 `/images/` 开头（如 `/images/photos/sunset.jpg`）
- 文件名大小写一致

### Q: 网站没更新？

Push 后等 1-2 分钟。如果超过 5 分钟还没更新，去 https://vercel.com/cao3/personal-site/deployments 看构建日志。

### Q: 怎么加新页面？

在 `src/app/` 下新建目录 + `page.tsx`，参考现有页面的写法。导航链接在 `src/components/Navbar.tsx` 的 `NAV_ITEMS` 数组里加。

### Q: 本地 `npm run dev` 报错？

```bash
rm -rf node_modules
npm install
npm run dev
```

---

## 技术栈

| 层 | 技术 |
|----|------|
| 框架 | Next.js 16 (App Router) |
| 样式 | Tailwind CSS 4 |
| 语言 | TypeScript |
| 内容 | Markdown (gray-matter + remark) |
| 留言 | GitHub Issues API |
| 部署 | Vercel (自动 CI/CD) |
| 测试 | Vitest |
