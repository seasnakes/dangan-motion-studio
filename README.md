# dangan-motion-studio · 光彩跃然

> 参考《弹丸论破 2》开场动画搭建的本地 Canvas 2D 可编辑片头工作台（V29 · 《Token 冒险岛 / 超级词元辩驳》）。

![Token 冒险岛原服装版封面](exports/token-island-cover-original-outfits-v26.png)

## 简介

`dangan-motion-studio` 是一个零前端构建依赖的本地网页动画编辑器，基于 HTML5 Canvas 2D 与本地 Python 服务实现，完整支持 **16 位 AI 娘 + 4 个固定吉祥物/来宾角色**（以及原角色模式）、**33 段可编辑镜头（1920×1080 · 60fps · 70.92s）**，以及 **V29 本地人物自动抠图与双眼锚点定位**。

> **状态说明**：本工程为可运行的交互式编辑器与复刻工作台（V29），核心镜头运动、角色替换、逐帧对照与视频导出均可使用；在姿势细节、专有字形、粒子、光照与遮挡等维度仍有人工近似，**不声称与原片达到逐像素一比一复刻**。完整版本演进记录见 [docs/CHANGELOG.md](docs/CHANGELOG.md)。

## 核心特性

- **双模式阵容**：
  - **AI 学园模式** (`/?cast=ai&v=29`)：16 位 AI 角色（GPT、DeepSeek、Kimi、Grok、小米 MiMo、Llama、通义千问、MiniMax、豆包＋Claude 双人镜头、智谱 GLM、Suno、Perplexity、Gemini、文心一言、腾讯混元）+ 4 个独立固定角色形态（Hugging Face 常态/黑化/战败与蓝西装来宾），内置 16 个彩色模型/机构矢量 Logo 粒子开场与音量增强音轨（−14 LUFS）。
  - **原角色模式** (`/?cast=original&v=29`)：完整保留原角色立绘槽位与时间轴。
- **V29 本地人物准备流程**：上传 PNG / JPG / WebP 自动草稿预览，本地完成 `isnet-anime` 二次元抠图、YOLOv3 + HRNetV2（28 关键点）双眼定位与手动校正、前景主题色提取、4 种单图动态预设（沿用镜头运动 / 轻摆 / 柔和呼吸 / 跃动），确认后一键应用至全片关联镜头并支持撤销。
- **全片可编辑时间轴**：33 段镜头支持排序、增删、复制、时长调整、文字/副标/背景/配色修改，四类图层（背景 / 人物 / 文字 / 转场与装饰）独立开关。
- **逐帧对照与导出**：内置原片 60fps 预览副本（`reference/source-60fps.mp4`），支持并排与 50% 叠加逐帧核查；支持浏览器直接导出 WebM 或通过本地 FFmpeg 转换为 1080p60 MP4，以及含素材 JSON 项目导入/导出。

## 快速开始

### 1. 基础启动（仅预览、编辑与导出，无需额外依赖）

需要 **Python 3.10+** 与现代浏览器（推荐 Chrome / Edge）；如需导出 MP4，还需本机已安装 `ffmpeg`。

```bash
python3 server.py --port 8766
```

启动后在浏览器打开：

- **AI 娘版（推荐）**：`http://127.0.0.1:8766/?cast=ai&v=29`
- **原角色版**：`http://127.0.0.1:8766/?cast=original&v=29`

> 服务仅监听本机 `127.0.0.1`。音乐、模块加载与逐帧对照均依赖本地 HTTP 服务，请勿直接双击打开 `index.html`。若终端配置了全局代理，请确保 `NO_PROXY` 包含 `127.0.0.1,localhost,::1`。

### 2. 启用 V29 本地人物自动抠图与双眼识别（可选）

如果希望在上传新角色图片时启用自动抠图与 28 点人脸双眼检测，可按以下方式在独立 Python 3.13 环境中安装推理依赖（模型首次运行时自动缓存至本机用户目录，不混入项目代码）：

```bash
python3.13 -m venv ~/.local/share/guangcai-character/venv
~/.local/share/guangcai-character/venv/bin/python -m pip install -r requirements-character.txt
python3 tools/start-editor.py --port 8766
```

### 3. 导入默认示例项目 / 生成含素材便携 JSON

- 仓库内置可读路径版项目：`handoff/AI示例项目_路径版.json` 以及对应 V28 成片的快照 `qa/ai-school-v28-project.json`。
- 如需生成内嵌全部立绘与音乐的单文件便携 JSON（约 38 MB，用于跨设备导入），运行：

```bash
node handoff/export-ai-example.mjs
```

详细接手指引见 [handoff/接手说明.md](handoff/接手说明.md)。

## 目录结构

```text
.
├── index.html / style.css / app.js   # 编辑器 UI、时间轴、项目管理与导出交互
├── engine.js                         # 1920×1080 60fps Canvas 2D 合成与关键帧引擎
├── *-design.js / ai-cast.js / ...    # 角色阵容、片头、文字条、镜头与动画预设模块
├── character-import.js               # V29 人物准备草稿、双眼校正与预设前端逻辑
├── server.py / character_service.py  # 本地静态服务、FFmpeg 转码与人物预处理 API
├── assets/                           # AI 角色透明立绘、原版立绘、SVG Logo、字体与运动数据 JSON
├── reference/                        # 增强音轨、原片参考音轨、60fps 逐帧对照视频与切镜数据
├── inputs/                           # 固定角色原始参考图
├── exports/                          # 终版 4:3 封面（V26 原服装版 & V25 泳衣版）
├── handoff/                          # 默认 AI 示例项目（路径版）、打包脚本与接手说明
├── tools/                            # 启动器、运动估计脚本与回归测试集
├── qa/                               # 回归测试基准数据与核心项目快照
├── docs/CHANGELOG.md                 # V2–V29 完整迭代记录与原始 README
└── THIRD_PARTY_NOTICES.md            # 第三方素材、字体与开源模型版权声明
```

## 运行测试

需要 Node.js 20+：

```bash
# 核心时间轴与数据结构校验
node tests.mjs

# V29 人物准备、镜头运镜、Logo、主题色等回归测试
node tools/test-character-v29.mjs
node tools/test-opening-ai.mjs
node tools/test-fixed-characters.mjs
node tools/test-lineup-v15.mjs
node tools/test-theme-v16.mjs
node tools/test-motion-v17.mjs
node tools/test-motion-v18.mjs
node tools/test-motion-v19.mjs
```

> 注：`tools/test-offline-motion.mjs` 等离线 Canvas 渲染脚本额外依赖 `@napi-rs/canvas`（未默认安装，按需 `npm install @napi-rs/canvas`）。

## 版权与素材声明

本仓库用于个人学习、技术复刻实验与非商业同人创作展示，**不对第三方素材授予额外商业授权**。

- 原片结构、原角色立绘与原片音轨版权归 **Spike Chunsoft** 及相关权利人所有。
- AI 学园角色立绘来源于 [lshhhhhhh/ai-school-op](https://github.com/lshhhhhhh/ai-school-op/tree/main/cast/designs)（CC BY-NC 4.0），本工程仅作去白底与局部姿态调整。
- 随附中文字体遵循 SIL Open Font License 1.1。

完整出处与许可明细请阅读 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
