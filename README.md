GeoDraw 几何图解 · 高中数学几何题自动画图

输入一段几何题文字（或语音 / 拍照识别），自动绘制对应的平面图形或三维立体图形，
支持鼠标旋转、缩放、平移，帮助学生与审稿人直观理解几何结构。

目标用户

- 高中生：读几何题时在脑中"看不见图"，想立刻看到准确图形；
- 教师/出题人：快速生成课堂演示图；
- 同学/审稿人：在浏览器里自由旋转三维模型，检查任意视角。

功能一览

| 模块 | 说明 |
|---|---|
| 文字/语音/图片(OCR) 输入 | 多方式输入题目，图片自动转文字（已内置 OCR 依赖，支持离线/内网部署） |
| 识别引擎 | 规则库归一化 → 匹配打分 → 生成绘图指令 |
| 2D 渲染 | SVG，支持 polygon/circle/ellipse/line/seg/point/angle 等通用图元 |
| 3D 渲染 | Three.js，支持 box/poly3/pyramid/sphere/cone/cylinder/prism 等，可旋转缩放 |
| 演示测试 | 内置 5 道高考真题 + 4 道移植能力题，一键回归测试 |
| 待升级队列 | 无法识别的题目自动记录，导出 JSON 交给 AI 扩充规则库（见 UPGRADE.md） |

技术栈

- 构建工具：Vite
- 前端框架：React
- 3D 渲染：Three.js
- OCR 识别：Tesseract.js（本地打包 worker 与语言包，无需外网）
- 包管理器：pnpm

快速开始

本项目已升级为基于 Vite + React 的现代化前端工程，请使用以下命令进行本地开发和构建：

1. 安装依赖（推荐使用 pnpm）

pnpm install --frozen-lockfile

2. 本地运行（开发模式）

pnpm run dev

浏览器访问终端输出的本地地址（如 http://localhost:5173）。

3. 构建生产环境静态文件

pnpm run build

构建产物目录：打包后的完整静态目录默认输出在 dist/ 目录下。该目录包含 index.html、打包后的 JS/CSS 资源以及 OCR 所需的 Worker 和语言包。

部署说明：本项目支持部署到子目录（例如 https://yourdomain.com/geodraw/）。在 Vite 配置中已处理好资源路径，直接将 dist/ 目录下的所有文件上传至您的服务器子目录即可正常工作。

目录结构

见 UPGRADE.md。核心业务逻辑已保留并集成至 React 组件中（复用 engine.js、patterns.js 等）。几何规则库升级只需修改 patterns.js。

反馈

网页右上角「提交反馈」按钮直达 Issues；或访问
https://github.com/odysseus-2026/geodraw/issues 。

License

MIT
