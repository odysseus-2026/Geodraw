# GeoDraw 几何图解

<p align="center">
  <img src="docs/Gemini_Generated_Image_bpx1vrbpx1vrbpx1.jpg" width="160" alt="GeoDraw logo">
</p>

<h1 align="center">GeoDraw 几何图解</h1>

<p align="center">
  高中数学几何题自动画图工具
</p>

<p align="center">
  输入文字、语音或拍照，即可自动理解几何题目，生成可交互的 2D 平面图形与 3D 立体模型。
</p>

<p align="center">
  <a href="#产品亮点">产品亮点</a>
  ·
  <a href="#快速开始">快速开始</a>
  ·
  <a href="#部署说明">部署说明</a>
  ·
  <a href="https://github.com/odysseus-2026/geodraw/issues">提交反馈</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/odysseus-2026/geodraw"></a>
  <a href="https://github.com/odysseus-2026/geodraw/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/odysseus-2026/geodraw?style=social"></a>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black">
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-black?logo=threedotjs&logoColor=white">
</p>

---

## 认识 GeoDraw

GeoDraw 是一款面向高中生、教师与数学爱好者的智能几何图解工具，旨在降低几何题目的空间想象门槛，让抽象的几何关系变得直观、可见、可交互。

只需输入一道几何题目，GeoDraw 就能通过智能识别引擎分析题目内容，生成对应的平面几何图形或三维立体模型。

无论是平面几何中的点、线、圆，还是立体几何中的棱柱、棱锥、球体，都可以在浏览器中直观呈现，并支持自由旋转、缩放和平移。

**让几何不再停留于文字，而是真正看得见。**

## 产品亮点

### 🎙️ 多模态题目输入

支持多种题目输入方式：

- **文字输入**：直接粘贴或输入几何题目。
- **语音输入**：通过语音识别快速录入题目。
- **图片识别（OCR）**：拍照或上传题目图片，自动提取文字内容。

内置 Tesseract.js 所需的 Worker、核心文件与语言包，无需依赖外部 CDN，支持离线及内网环境运行。

### 📐 2D 与 3D 双引擎渲染

根据题目类型自动生成对应的几何图形。

- **2D 平面几何**：基于 SVG 渲染，支持 polygon、circle、ellipse、line、seg、point、angle 等通用图元。
- **3D 立体几何**：基于 Three.js 渲染，支持 box、poly3、pyramid、sphere、cone、cylinder、prism 等几何体。

支持鼠标交互，可自由旋转、缩放和平移模型，从不同角度观察几何结构。

### 🧠 智能几何识别引擎

采用规则库驱动的题目理解与绘图生成机制：

规则库归一化 → 特征匹配与打分 → 生成绘图指令 → 图形渲染。

通过对题目中的几何对象、空间关系和关键条件进行识别，将自然语言转化为标准化绘图指令。

目前内置 5 道高考真题与 4 道移植能力测试题，支持一键回归测试，方便验证识别效果与规则库更新。

### 📥 待升级队列

当系统遇到暂时无法识别的题目时，会自动将其记录到本地未匹配队列。

支持导出 JSON 数据，方便后续交由 AI 分析、补充识别规则，不断扩展系统的题目覆盖范围。

详细说明请参阅 `UPGRADE.md`。

### 📴 OCR 本地化与离线部署

项目已将 Tesseract.js 的 Worker、核心文件及语言包集成至本地工程。

- 无需连接外部 CDN。
- 支持离线环境运行 OCR。
- 支持内网及子目录部署。
- 减少对第三方外部资源的依赖。

## 技术栈

| 模块 | 技术方案 |
|---|---|
| 前端框架 | React |
| 构建工具 | Vite |
| 2D 图形渲染 | SVG |
| 3D 图形渲染 | Three.js |
| 图片文字识别 | Tesseract.js |
| 规则识别引擎 | JavaScript |
| 包管理器 | pnpm |

## 快速开始

项目采用 Vite + React 架构，请确保本地已安装 Node.js 与 pnpm。

### 1. 安装依赖

```bash
pnpm install --frozen-lockfile
