# 富文本编辑器

一个基于 Next.js 的富文本编辑器，支持实时预览和本地存储。

## 功能特性

- **富文本编辑**：支持加粗、斜体、下划线、删除线、高亮等文本样式
- **标题层级**：支持 H1、H2、H3 三级标题
- **列表**：支持有序列表和无序列表
- **引用和代码**：支持引用块和代码块
- **对齐方式**：支持左对齐、居中、右对齐
- **媒体插入**：支持插入链接和图片
- **实时预览**：左侧编辑，右侧实时预览
- **可调节布局**：拖动中间分割线调整左右两边宽度
- **本地存储**：内容自动保存到 localStorage，刷新不丢失
- **深色主题**：采用深色主题设计，护眼舒适
- **响应式**：移动端自动切换为上下布局

## 技术栈

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Tiptap (富文本编辑器)

## 快速开始

### 前提条件

- Node.js 20+
- Docker（如使用 Dev Container）

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 使用 Dev Container

1. 安装 [Docker Desktop](https://www.docker.com/products/docker-desktop)
2. 在 VS Code 或 Cursor 中打开项目
3. 按 `F1`，选择 "Dev Containers: Reopen in Container"
4. 等待容器构建完成后，运行 `npm run dev`

## 项目结构

```
├── .devcontainer/       # Dev Container 配置
├── .claude/             # Claude MCP 配置
├── .cursor/             # Cursor MCP 配置
├── .vscode/             # VS Code MCP 配置
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 首页（编辑器）
├── components/
│   ├── RichTextEditor.tsx    # 富文本编辑器组件
│   ├── Preview.tsx           # 预览组件
│   ├── ResizableSplitPane.tsx # 可调节分割面板
│   └── Toolbar.tsx           # 工具栏组件
└── public/              # 静态资源
```

## 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 (端口 3000) |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |

## MCP 配置

项目已配置 MCP (Model Context Protocol) 支持：

- `.cursor/mcp.json` - Cursor 编辑器
- `.vscode/mcp.json` - VS Code
- `.claude/mcp.json` - Claude

## 部署

可以部署到 Vercel、Docker 或其他支持 Node.js 的平台。

```bash
# 构建
npm run build

# 启动
npm run start
```
