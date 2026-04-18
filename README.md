# Scripture Link (经纬)

结合极简美学、社交搭子与游戏化成长体系的年轻化圣经学习平台。

## 核心功能

- **沉浸式中英阅读器**：支持 NIV / 和合本对照，极简流式布局。
- **灵感胶囊**：10+ 款高审美模版，一键生成美图分享。
- **灵性花园**：游戏化打卡系统，见证生命的成长。
- **语义搜索**：心情搜索功能，找到此时此刻最适合你的经文。

## 技术栈

- **框架**: [Next.js 15+](https://nextjs.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图标**: [Lucide React](https://lucide.dev/)

## 快速开始

### 本地开发

1. 安装依赖:
   ```bash
   npm install
   ```

2. 启动开发服务器:
   ```bash
   npm run dev
   ```

3. 访问 [http://localhost:3000](http://localhost:3000) 查看结果。

## 部署到 Vercel

### 方法一：通过 GitHub (推荐)

1. 在 GitHub 上创建一个新的私有或公开仓库。
2. 将本地代码推送到 GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <你的仓库地址>
   git push -u origin main
   ```
3. 登录 [Vercel](https://vercel.com/)。
4. 点击 "Add New Project"，导入刚才创建的 GitHub 仓库。
5. 点击 "Deploy"，等待 1-2 分钟即可完成发布。

### 方法二：通过 Vercel CLI

1. 全局安装 Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. 在项目根目录运行部署命令:
   ```bash
   vercel
   ```
3. 按照终端提示完成登录和项目配置。
4. 部署完成后，运行以下命令发布到生产环境:
   ```bash
   vercel --prod
   ```

---

> **Scripture Link**: 这不仅是一个阅读器，更是一个“灵魂的数字栖息地”。
